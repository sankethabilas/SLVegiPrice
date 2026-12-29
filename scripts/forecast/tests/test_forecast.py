"""Run: python scripts/forecast/tests/test_forecast.py"""

import os
import sys
import tempfile
import unittest

import numpy as np
import pandas as pd

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

import model  # noqa: E402
import store  # noqa: E402
from features import FEATURES, build_panel, load_history  # noqa: E402
from predict import target_date  # noqa: E402


def synthetic_history(products=5, days=200, seed=1):
    rng = np.random.default_rng(seed)
    rows = []
    for pid in range(1, products + 1):
        price = 100.0 * pid
        for d in pd.date_range("2026-01-01", periods=days, freq="D"):
            price *= np.exp(rng.normal(0, 0.05))
            if d.dayofweek == 6:  # no market on Sundays
                continue
            rows.append({"product_id": pid, "product_name": f"P{pid}", "date": d,
                         "min_price": round(price * 0.95, 2), "max_price": round(price * 1.05, 2)})
    df = pd.DataFrame(rows)
    df["price"] = (df["min_price"] + df["max_price"]) / 2
    return df


class FeatureTests(unittest.TestCase):
    def test_features_never_use_future_prices(self):
        df = synthetic_history()
        cut = pd.Timestamp("2026-04-01")
        changed = df.copy()
        later = changed["date"] > cut
        changed.loc[later, ["min_price", "max_price", "price"]] *= 3
        cols = [c for c in FEATURES if c != "product"]
        a = build_panel(df).query("date <= @cut")[cols].reset_index(drop=True)
        b = build_panel(changed).query("date <= @cut")[cols].reset_index(drop=True)
        pd.testing.assert_frame_equal(a, b)

    def test_rows_only_for_market_days_and_targets_skip_gaps(self):
        panel = build_panel(synthetic_history())
        self.assertFalse((panel["date"].dt.dayofweek == 6).any())
        saturday = panel[panel["date"].dt.dayofweek == 5]
        # Saturday + 1 day is a Sunday with no price: no target, never a filled one
        self.assertTrue(saturday["target_1"].isna().all())
        self.assertTrue(saturday["target_2"].notna().any())
        monday = panel[(panel["date"].dt.dayofweek == 0) & (panel["date"] > "2026-01-10")]
        self.assertTrue((monday["gap"] == 2).all())

    def test_zero_and_negative_prices_are_dropped(self):
        with tempfile.TemporaryDirectory() as tmp:
            path = os.path.join(tmp, "h.csv")
            pd.DataFrame([
                {"product_id": 1, "product_name": "A", "date": "2026-01-01", "min_price": 100, "max_price": 110},
                {"product_id": 1, "product_name": "A", "date": "2026-01-02", "min_price": 0, "max_price": 110},
                {"product_id": 1, "product_name": "A", "date": "2026-01-03", "min_price": -5, "max_price": 0},
            ]).to_csv(path, index=False)
            df = load_history(path)
        self.assertEqual(list(df["date"].dt.day), [1])
        self.assertEqual(store.num(0), None)
        self.assertEqual(store.num("-3"), None)
        self.assertEqual(store.num("82.50"), "82.5")


class ModelTests(unittest.TestCase):
    def test_low_mid_high_are_ordered(self):
        panel = build_panel(synthetic_history())
        models = model.fit(panel, 1)
        low, mid, high = model.predict(models, panel.tail(50))
        self.assertTrue(np.all(low <= mid) and np.all(mid <= high))
        w_lo, w_hi = model.widen(low, mid, high, 1.5)
        self.assertTrue(np.all(w_lo <= mid) and np.all(mid <= w_hi))

    def test_fit_scale_reaches_target_coverage(self):
        rng = np.random.default_rng(0)
        actual = rng.normal(0, 1, 2000)
        zeros = np.zeros_like(actual)
        scale = model.fit_scale(zeros - 0.5, zeros, zeros + 0.5, actual)
        lo, hi = model.widen(zeros - 0.5, zeros, zeros + 0.5, scale)
        self.assertGreaterEqual(np.mean((actual >= lo) & (actual <= hi)), 0.8)
        self.assertLess(np.mean((actual >= lo + 0.05) & (actual <= hi - 0.05)), 0.8)


class DateTests(unittest.TestCase):
    def test_dates_cross_month_and_year_ends(self):
        self.assertEqual(target_date("2026-12-29", 3), "2027-01-01")
        self.assertEqual(target_date("2026-12-29", 30), "2027-01-28")
        self.assertEqual(target_date("2027-02-27", 2), "2027-03-01")
        self.assertEqual(target_date("2028-02-28", 1), "2028-02-29")
        self.assertEqual(target_date("2026-01-31", 1), "2026-02-01")


class StoreTests(unittest.TestCase):
    def test_write_csv_is_sorted_and_idempotent(self):
        with tempfile.TemporaryDirectory() as tmp:
            path = os.path.join(tmp, "d.csv")
            rows = {
                ("10", "2026-01-02"): store.dambulla_row(10, " B ", "2026-01-02", 5, 6),
                ("9", "2026-01-01"): store.dambulla_row(9, "A", "2026-01-01", 1, 2),
            }
            self.assertTrue(store.write_csv(path, store.DAMBULLA_FIELDS, rows, store.DAMBULLA_KEY))
            self.assertFalse(store.write_csv(path, store.DAMBULLA_FIELDS, store.read_csv(path, store.DAMBULLA_KEY), store.DAMBULLA_KEY))
            lines = store.read_text(path).splitlines()
        self.assertEqual(lines[1:], ["9,A,2026-01-01,1,2", "10,B,2026-01-02,5,6"])
        self.assertIsNone(store.dambulla_row(1, "A", "2026-01-01", 0, 5))


if __name__ == "__main__":
    unittest.main()

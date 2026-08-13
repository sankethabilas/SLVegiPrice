#!/usr/bin/env python3
"""
Continuous Background Scheduler Daemon for SLVegiPrice
=====================================================
Runs continuously in the background and triggers the price scraper daily at 06:00 AM (SLST).

Usage:
    python scripts/scheduler.py
"""

import sys
import time
import subprocess
import logging
from datetime import datetime, timedelta

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s [%(levelname)s] %(message)s",
    handlers=[logging.StreamHandler(sys.stdout)]
)
logger = logging.getLogger("SLVegiPriceScheduler")

TARGET_HOUR = 6
TARGET_MINUTE = 0


def run_scraper_job():
    logger.info("Triggering Daily Scraper Job at 06:00 AM...")
    try:
        cmd = [sys.executable, "scripts/scraper.py", "--source", "auto"]
        result = subprocess.run(cmd, capture_output=True, text=True, check=True)
        logger.info(f"Scraper Job completed successfully:\n{result.stdout}")
    except subprocess.CalledProcessError as e:
        logger.error(f"Scraper Job failed: {e.stderr}")


def main():
    logger.info("SLVegiPrice Daily Scheduler Service Started (Target: 06:00 AM Daily)")
    
    while True:
        now = datetime.now()
        target_time = now.replace(hour=TARGET_HOUR, minute=TARGET_MINUTE, second=0, microsecond=0)
        
        if now >= target_time:
            target_time += timedelta(days=1)
            
        seconds_until_next = (target_time - now).total_seconds()
        hours_until_next = seconds_until_next / 3600.0
        
        logger.info(f"Next scheduled scrape run at: {target_time.strftime('%Y-%m-%d %H:%M:%S')} (in {hours_until_next:.2f} hours)")
        
        # Sleep until target time or in 10-minute check intervals
        sleep_duration = min(seconds_until_next, 600)
        time.sleep(sleep_duration)
        
        # Re-check time
        if datetime.now() >= target_time:
            run_scraper_job()
            # Sleep 60 seconds to avoid duplicate trigger
            time.sleep(60)


if __name__ == "__main__":
    main()

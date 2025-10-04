#!/usr/bin/env python3
"""Performance verification for reaction switching."""
import asyncio
import time
from httpx import AsyncClient


async def main():
    """Verify reaction switch completes in <1s."""
    print("Performance test: Reaction switch timing")

    base_url = "http://localhost:8000"

    async with AsyncClient(base_url=base_url) as client:
        # Warm up
        await client.get("/api/v1/reactions")

        # Test reaction detail fetch (simulates frontend switch)
        start = time.time()
        response = await client.get("/api/v1/reactions/dt-fusion")
        elapsed = time.time() - start

        if response.status_code == 200:
            print(f"  ✓ GET /api/v1/reactions/dt-fusion")
            print(f"    Response time: {elapsed*1000:.1f}ms")

            if elapsed < 1.0:
                print(f"  ✓ PASS: Response within 1 second")
            else:
                print(f"  ✗ FAIL: Response took {elapsed:.2f}s (>1s)")
                exit(1)
        else:
            print(f"  ✗ FAIL: Got status {response.status_code}")
            exit(1)


if __name__ == "__main__":
    asyncio.run(main())

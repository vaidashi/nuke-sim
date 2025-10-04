#!/usr/bin/env python3
"""Check reaction data payload size."""
import json
import gzip
import sys
from pathlib import Path

# Import reactions dataset
sys.path.insert(0, str(Path(__file__).parent.parent.parent / "backend" / "src"))

from data.reactions_dataset import get_all_reactions


def main():
    """Verify payload size is under 100KB compressed."""
    reactions = get_all_reactions()

    # Serialize to JSON
    json_data = json.dumps([r.model_dump() for r in reactions])
    uncompressed_size = len(json_data.encode('utf-8'))

    # Compress
    compressed = gzip.compress(json_data.encode('utf-8'))
    compressed_size = len(compressed)

    print(f"Payload size check:")
    print(f"  Uncompressed: {uncompressed_size:,} bytes ({uncompressed_size/1024:.1f} KB)")
    print(f"  Compressed: {compressed_size:,} bytes ({compressed_size/1024:.1f} KB)")
    print(f"  Compression ratio: {uncompressed_size/compressed_size:.1f}x")

    MAX_SIZE_KB = 100
    if compressed_size > MAX_SIZE_KB * 1024:
        print(f"\n❌ FAIL: Compressed size exceeds {MAX_SIZE_KB}KB")
        sys.exit(1)
    else:
        print(f"\n✅ PASS: Payload is under {MAX_SIZE_KB}KB")
        sys.exit(0)


if __name__ == "__main__":
    main()

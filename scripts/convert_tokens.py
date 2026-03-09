#!/usr/bin/env python3
"""Utility to convert design-token JSON files into W3C DT CG format.

Usage:
    python scripts/convert_tokens.py <token-directory>

The script reads all ``*.json`` files under the given directory, flattens
hierarchies, and emits new files prefixed with ``converted-`` in the same
folder.  It detects colors (hex/rgb/hsl) and labels them ``$type: color``;
all other values become ``dimension``.  Original ``comment`` or
``description`` fields are preserved in ``$description``.

This is the code used earlier during the session.
"""

import json
import os
import re
import sys


def convert_node(node, path=None):
    """Recursively convert a token node to flat dictionary.

    ``path`` is a list of key segments; leaf tokens are those having a
    ``value`` field (and optionally ``comment``).  The resulting key is the
    segments joined by hyphen.
    """
    if path is None:
        path = []

    if isinstance(node, dict):
        # leaf token: has a value and maybe comment/description
        if "value" in node and (
            len(node) == 1 or "comment" in node or "description" in node
        ):
            name = "-".join(path)
            desc = node.get("comment") or node.get("description") or ""
            tok = {"$value": node["value"]}
            tok["$type"] = (
                "color" if re.match(r"#|rgb|hsl", str(node["value"])) else "dimension"
            )
            if desc:
                tok["$description"] = desc
            return {name: tok}

        # otherwise dive deeper
        merged = {}
        for k, v in node.items():
            merged.update(convert_node(v, path + [k]))
        return merged

    # scalar node: simple value
    name = "-".join(path)
    return {name: {"$value": node}}


def main():
    if len(sys.argv) != 2:
        print("Usage: convert_tokens.py <token-directory>")
        sys.exit(1)

    base = sys.argv[1]
    if not os.path.isdir(base):
        print(f"Directory not found: {base}")
        sys.exit(1)

    for fname in os.listdir(base):
        if fname.endswith(".json"):
            path = os.path.join(base, fname)
            with open(path, "r", encoding="utf-8") as f:
                data = json.load(f)
            out = {}
            for k, v in data.items():
                out.update(convert_node(v, [k]))
            newpath = os.path.join(base, "converted-" + fname)
            with open(newpath, "w", encoding="utf-8") as f:
                json.dump(out, f, indent=2)
            print("wrote", newpath)


if __name__ == "__main__":
    main()

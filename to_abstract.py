import json
import sys

from game_engine_software.openalex import undo_index


if __name__ == "__main__":
    print("opening ", sys.argv[1])
    with open(sys.argv[1]) as f:
        inverted_index = json.load(f)
        abstract = undo_index(inverted_index["abstract_inverted_index"])
        title = inverted_index["title"]
        print("# ", title)
        print(abstract)

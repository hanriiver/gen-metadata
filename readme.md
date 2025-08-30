 ### NFT Metadata Generator (ERC-721)

A tiny CLI to bulk-generate NFT metadata JSON files for ERC-721 collections.

Create 1.json … N.json in one shot, with correct OpenSea-compatible fields and IPFS URIs.

### Why?

No more manual repetition — generate hundreds/thousands of files at once.

Standards by default — name, description, image follow common metadata conventions.

Fewer IPFS mistakes — outputs proper ipfs://<CID> or ipfs://<folderCID>/<i>.png.

### Requirements

Node.js 18+

The script is an ES module (.mjs). If your repo has "type": "module" in package.json, you’re good.

### Usage

```
node root/filename.mjs \
  --imageCid <CID or folderCID> \
  --count <N> \
  --name "CollectionName" \
  --desc "Description text" \
  --out <outputDir> \
  [--single]

```

### Flags



--imageCid (required):

File CID when every token shares the same image (use with --single)

Folder CID when images are 1.png, 2.png, ... inside a directory

--count (required): number of tokens to generate (e.g. 1000)

--name (required): base name; files become "<name> #<i>"

--desc (required): description for all tokens

--out (required): directory to write JSON files into

--single (optional): use a single file CID for all tokens’ image

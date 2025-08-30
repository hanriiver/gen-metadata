import fs from 'node:fs'
import path from 'node:path'

const args = process.argv.slice(2)
const getArg = (key, def) => {
  const i = args.indexOf(`--${key}`)
  if (i !== -1 && args[i + 1] && !args[i + 1].startsWith('--')) return args[i + 1]
  return def
}
const hasFlag = (key) => args.includes(`--${key}`)

const imageCid = getArg('imageCid')
const countStr = getArg('count')
const name = getArg('name')
const desc = getArg('desc')
const outDir = getArg('out')


const single = hasFlag('single')

if (!imageCid || !countStr || !name || !desc || !outDir) {
  console.error(
    'Usage:\n' +
    '  node server/test/gen-metadata.mjs \\\n' +
    '    --imageCid <CID or folderCID> \\\n' +
    '    --count <N> \\\n' +
    '    --name "CollectionName" \\\n' +
    '    --desc "Description" \\\n' +
    '    --out <outputDir> \\\n' +
    '    [--single]\n\n' +
    'Notes:\n' +
    '  - --single: 하나의 이미지(파일 CID)를 1~N 모든 메타데이터가 공유할 때 켭니다.\n' +
    '  - 폴더 CID(예: images/1.png,2.png,...)를 쓸 거면 --single 빼고 CID만 주면\n' +
    '    image 필드가 ipfs://<CID>/<i>.png 형태로 생성됩니다.'
  )
  process.exit(1)
}

const count = Number(countStr)
if (!Number.isInteger(count) || count <= 0) {
  console.error('--count 는 양의 정수여야 합니다.')
  process.exit(1)
}

fs.mkdirSync(outDir, { recursive: true })

for (let i = 1; i <= count; i++) {
  const image = single
    ? `ipfs://${imageCid}`            // 파일 CID (모든 토큰이 같은 이미지)
    : `ipfs://${imageCid}/${i}.png`  // 폴더 CID (각 토큰이 i.png를 가리킴)

  const metadata = {
    name: `${name} #${i}`,
    description: desc,
    image, // OpenSea/메타데이터 표준 필드
    // 필요 시 속성 추가:
    // attributes: [{ trait_type: "Edition", value: i }]
  }

  const file = path.join(outDir, `${i}.json`)
  fs.writeFileSync(file, JSON.stringify(metadata, null, 2), 'utf8')
}

console.log(`   Generated ${count} metadata files into: ${outDir}`)
console.log(`   Mode: ${single ? 'single-image (file CID)' : 'folder-images (folder CID)'}`)

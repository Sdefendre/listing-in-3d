// Check the working tree, including untracked files. Refuse partially staged
// changes so that the checked copy always matches what would be committed.
import { execFileSync } from 'node:child_process'
import { readFileSync, lstatSync, existsSync } from 'node:fs'
import { exiftoolPath } from 'exiftool-vendored'

const git = (...args) => execFileSync('git', args, { encoding: 'utf8' })
const paths = git('ls-files', '-z', '--cached', '--others', '--exclude-standard')
  .split('\0')
  .filter(Boolean)
const staged = new Set(git('diff', '--cached', '--name-only', '-z').split('\0').filter(Boolean))
const markers = [
  ['listing link', /airbnb(?:\.|%2e)com(?:\/|%2f|\b)/i],
  ['personal name', new RegExp('ale' + 'na', 'i')],
  ['personal name', new RegExp('kris' + 'ten', 'i')],
  ['community', new RegExp('hamp' + 'ton', 'i')],
  ['locality', new RegExp('daven' + 'port', 'i')],
  ['locality', new RegExp('kissim' + 'mee', 'i')],
  ['source host', new RegExp('mus' + 'cache', 'i')],
  // Both new identifiers have 18 digits. Reject the whole class, including
  // grouped digits, without putting the private identifiers in the repository.
  ['listing identifier', /\d{17,}|(?:\d[ _-]?){18}/],
  ['coordinate pair', /(?<![\d.])[+-]?\d{1,2}\.\d{3,}°?\s*[NS]?\s*(?:[,;]|\s)\s*[+-]?\d{1,3}\.\d{3,}\b/i],
  ['degrees', /\d{1,3}°\s*\d{1,2}['′]|\d+\.\d+°\s*[NSEW]\b/i],
  ['location tag', /\b(?:lat(?:itude)?|lon(?:gitude)?|lng)\b["']?\s*[:=]\s*["']?[-+]?\d/i],
]
const precisionClaim = new RegExp('\\bex' + 'act\\b', 'i')
let failures = 0
function reject(reason, index) {
  console.error(`Privacy check failed in file #${index + 1} (git ls-files order): ${reason}`)
  failures++
}
for (const path of git('diff', '--name-only', '-z').split('\0')) {
  if (staged.has(path)) reject('staged and working copies differ', paths.indexOf(path))
}

const media = []
for (const [i, path] of paths.entries()) {
  if (!existsSync(path) || !lstatSync(path).isFile()) {
    reject('missing file or link', i)
    continue
  }
  const data = readFileSync(path)
  const content = path + '\n' + data.toString('utf8')
  for (const [reason, pattern] of markers) if (pattern.test(content)) reject(reason, i)
  if (!data.includes(0) && precisionClaim.test(content)) reject('unsupported precision claim', i)
  if (
    /\.(?:webp|png|jpe?g|gif|heic|avif|tiff?|svg|bmp|ico|mp4|mov)$/i.test(path) ||
    /^(?:\xff\xd8|\x89PNG|RIFF....WEBP|GIF8|II\*|MM\x00)/s.test(data.toString('latin1', 0, 12))
  ) {
    media.push(path)
  }
}
if (media.length) {
  const tags = [
    'EXIF:all',
    'GPS:all',
    'XMP:all',
    'IPTC:all',
    'ICC_Profile:all',
    'GPSCoordinates',
    'Keys:all',
    'ItemList:all',
    'UserData:all',
    'Comment',
    'Author',
    'Description',
    'Warning',
    'Error',
  ]
  const rows = JSON.parse(
    execFileSync(
      await exiftoolPath(),
      ['-j', '-G', '-a', ...tags.map((tag) => '-' + tag), ...media.map((path) => './' + path)],
      { encoding: 'utf8' },
    ),
  )
  if (rows.length !== media.length) throw Error('Incomplete ExifTool scan')
  for (const { SourceFile, ...metadata } of rows) {
    if (Object.keys(metadata).length)
      reject(Object.keys(metadata).join(', '), paths.indexOf(SourceFile.replace(/^\.\//, '')))
  }
}
if (failures) process.exit(1)
console.log(`PASS  ${paths.length} files checked for private details and unsupported claims`)
console.log(`PASS  ExifTool checked ${media.length} media files. No EXIF, GPS, XMP, IPTC, ICC or personal video tags found.`)

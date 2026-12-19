import { Parser } from 'acorn'
import jsx from 'acorn-jsx'
import escapeStringRegexp from 'escape-string-regexp'
import path from 'node:path'
import { unifiedConditional } from 'unified-conditional'

function remarkWorkLayout() {
  let parser = Parser.extend(jsx())
  let parseOptions = { ecmaVersion: 'latest', sourceType: 'module' }

  return (tree) => {
    let layoutImport = "import CaseStudyLayout from '@/app/work/wrapper'"
    let layoutExport = `export default function Layout(props) {
      return <CaseStudyLayout {...props} caseStudy={caseStudy} />
    }`

    for (let value of [layoutImport, layoutExport]) {
      tree.children.push({
        type: 'mdxjsEsm',
        value,
        data: { estree: parser.parse(value, parseOptions) },
      })
    }
  }
}

const workDirectory = escapeStringRegexp(
  path.resolve('src/app/work') + path.sep,
)
const workLayout = [
  unifiedConditional,
  [new RegExp(`^${workDirectory}`), [remarkWorkLayout]],
]

export default workLayout

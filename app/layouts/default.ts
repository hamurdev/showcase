import { Outlet, useHead, useServerHead } from "@hamur/adapter-html"
import showcase from "../../lib/page-script.ts?script"
import { showcaseStyles } from "../../lib/showcase-styles.ts"
import { styles } from "../../lib/styles.ts"

export default function DefaultLayout(): string {
  useHead({ script: [showcase] })
  useServerHead({
    style: [
      { innerHTML: styles, key: "docs" },
      { innerHTML: showcaseStyles, key: "showcase" },
    ],
  })
  return `<div class="ds">
  <a href="#main" class="ds-skip">Skip to content</a>
  <div class="ds-accent" aria-hidden="true"></div>
  ${Outlet()}
</div>`
}

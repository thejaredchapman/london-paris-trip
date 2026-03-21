const fs = require('fs');

function fixApp() {
  let content = fs.readFileSync('src/App.tsx', 'utf8');
  content = "import { useState } from 'react';\n" + content.replace(/import { useState } from "react";\n\n/g, "");
  fs.writeFileSync('src/App.tsx', content);
}

function fixCodeBlock() {
  let content = fs.readFileSync('src/components/CodeBlock.tsx', 'utf8');
  content = "import { useState } from 'react';\n" + content.replace(/import { useState } from "react";\n/g, "");
  fs.writeFileSync('src/components/CodeBlock.tsx', content);
}

fixApp();
fixCodeBlock();

# Solution-Style TypeScript Project References Templates

## 1. Root `tsconfig.base.json`
```json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "NodeNext",
    "moduleResolution": "NodeNext",
    "strict": true,
    "composite": true,
    "declaration": true,
    "declarationMap": true,
    "skipLibCheck": true,
    "esModuleInterop": true
  }
}
```

## 2. Root Solution `tsconfig.json`
```json
{
  "files": [],
  "references": [
    { "path": "./packages/core" }
  ]
}
```

## 3. Package `packages/<target>/tsconfig.json`
```json
{
  "extends": "../../tsconfig.base.json",
  "compilerOptions": {
    "rootDir": "src",
    "outDir": "dist"
  },
  "include": ["src"]
}
```

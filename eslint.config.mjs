import { dirname } from "path";
import { fileURLToPath } from "url";
import { FlatCompat } from "@eslint/eslintrc";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
});

const eslintConfig = [
  ...compat.extends("next/core-web-vitals", "next/typescript"),
  {
    rules: {
      // 미사용 변수 에러
      "@typescript-eslint/no-unused-vars": [
        "error",
        { argsIgnorePattern: "^_", varsIgnorePattern: "^_" },
      ],
      // any 타입 경고
      "@typescript-eslint/no-explicit-any": "warn",
      // console.log 경고 (console.error/warn은 허용)
      "no-console": ["warn", { allow: ["error", "warn"] }],
      // import 정렬
      "import/order": [
        "error",
        {
          groups: [
            "builtin",
            "external",
            "internal",
            "parent",
            "sibling",
            "index",
          ],
          "newlines-between": "always",
          alphabetize: { order: "asc" },
        },
      ],
      // React import 불필요 (Next.js)
      "react/react-in-jsx-scope": "off",
      // key prop 필수
      "react/jsx-key": "error",
      // self-closing 컴포넌트
      "react/self-closing-comp": "error",
    },
  },
];

export default eslintConfig;

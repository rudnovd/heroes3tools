import type { Config } from 'stylelint'

export default {
  extends: [
    'stylelint-config-standard',
    'stylelint-config-recess-order',
  ],
  plugins: [
    'stylelint-declaration-block-no-ignored-properties',
    'stylelint-order',
    'stylelint-rem-over-px',
  ],
  overrides: [
    {
      files: ['**/*.vue'],
      customSyntax: 'postcss-html',
    },
  ],
  rules: {
    'at-rule-empty-line-before': 'never',
    'declaration-empty-line-before': 'never',
    'plugin/declaration-block-no-ignored-properties': true,
    'rule-empty-line-before': 'never',
    'selector-class-pattern': '[a-z]([a-z-]+)?(__([a-z]+-?)+)?(--([a-z]+-?)+){0,2}',
    'rem-over-px/rem-over-px': true,
    'declaration-property-value-no-unknown': [
      true,
      {
        ignoreProperties: {
          '/.*/': ['/v-bind\\(/'],
        },
      },
    ],
  },
} satisfies Config

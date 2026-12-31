import mourner from 'eslint-config-mourner'

export default [
    {ignores: ['debug/dist/']},
    ...mourner,
    {
        rules: {
            '@stylistic/space-before-function-paren': [2, 'always'],
            '@stylistic/semi': [2, 'never'],
            'prefer-arrow-callback': 0
        }
    },
    {
        files: ['src/debug.js'],
        languageOptions: {
            globals: {L: 'readonly'}
        },
        rules: {
            'no-debugger': 0
        }
    }
]

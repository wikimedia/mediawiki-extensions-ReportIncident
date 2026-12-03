'use strict';

const { defineConfig, globalIgnores } = require( 'eslint/config' );
const wikimedia = require( 'eslint-config-wikimedia/flat' );

// Directories with their own config, which other configs don't apply to.
// These were directories with `"root": true` in .eslintrc.json.
const rootDirs = {
	jest: [ 'tests/jest/**' ],
	selenium: [ 'tests/selenium/**' ]
};

module.exports = defineConfig( [
	globalIgnores( [
		// Build
		'coverage/',
		'vendor/',

		// Language files written automatically by TranslateWiki
		'**/i18n/**/*.json',
		'!**/i18n/**/en.json',
		'!**/i18n/**/qqq.json'
	] ),

	// Code which runs in MediaWiki, Gruntfile.js, etc.
	{
		ignores: Object.values( rootDirs ).flat(),
		extends: [ wikimedia( 'jquery', 'client', 'mediawiki' ) ]
	},

	// Tests
	{
		files: rootDirs.jest,
		extends: [ wikimedia( 'jquery', 'client', 'mediawiki', 'jest' ) ],
		languageOptions: {
			ecmaVersion: 2022
		},
		rules: {
			'compat/compat': 'off',
			'max-len': [
				'error',
				{
					code: 120,
					tabWidth: 4,
					ignorePattern: '^// eslint-.+',
					ignoreUrls: true,
					ignoreComments: false,
					ignoreRegExpLiterals: true,
					ignoreStrings: true,
					ignoreTemplateLiterals: true
				}
			],
			'es-x/no-async-functions': 'off',
			'jest/valid-title': [ 'error', {
				ignoreTypeOfTestName: true
			} ]
		}
	},
	{
		files: rootDirs.selenium,
		extends: [ wikimedia( 'selenium' ) ],
		languageOptions: {
			sourceType: 'module'
		}
	}
] );

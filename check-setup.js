#!/usr/bin/env node

/**
 * Pre-deployment checklist script
 * Run this before deploying to verify everything is configured correctly
 */

const fs = require('fs');
const path = require('path');

console.log('\n🔍 G Techno Deployment Readiness Check\n');
console.log('=====================================\n');

let allGood = true;
const warnings = [];
const errors = [];

// Check 1: netlify.toml exists
if (fs.existsSync('netlify.toml')) {
  console.log('✅ netlify.toml found');
} else {
  console.log('❌ netlify.toml missing');
  errors.push('netlify.toml is required for Netlify deployment');
  allGood = false;
}

// Check 2: package.json has @netlify/plugin-nextjs
try {
  const packageJson = JSON.parse(fs.readFileSync('package.json', 'utf8'));
  if (packageJson.devDependencies && packageJson.devDependencies['@netlify/plugin-nextjs']) {
    console.log('✅ @netlify/plugin-nextjs installed');
  } else {
    console.log('❌ @netlify/plugin-nextjs not found in package.json');
    errors.push('Run: npm install --save-dev @netlify/plugin-nextjs');
    allGood = false;
  }
} catch (e) {
  console.log('❌ Could not read package.json');
  errors.push('package.json is missing or invalid');
  allGood = false;
}

// Check 3: .env file exists
if (fs.existsSync('.env')) {
  console.log('✅ .env file found');
  
  // Check for DATABASE_URL
  const envContent = fs.readFileSync('.env', 'utf8');
  if (envContent.includes('DATABASE_URL=')) {
    const dbUrl = envContent.match(/DATABASE_URL=(.+)/)?.[1]?.trim();
    if (dbUrl && dbUrl !== 'postgresql://username:password@host:port/database') {
      console.log('✅ DATABASE_URL is configured');
    } else {
      console.log('⚠️  DATABASE_URL needs to be updated with real credentials');
      warnings.push('Update DATABASE_URL in .env with your actual database connection string');
    }
  } else {
    console.log('❌ DATABASE_URL not found in .env');
    errors.push('Add DATABASE_URL to your .env file');
    allGood = false;
  }
  
  // Check for SMTP (optional)
  if (envContent.includes('SMTP_USER=') && envContent.includes('SMTP_PASS=')) {
    console.log('✅ SMTP credentials configured (email notifications enabled)');
  } else {
    console.log('ℹ️  SMTP credentials not configured (email notifications disabled)');
    warnings.push('Add SMTP_USER and SMTP_PASS to .env if you want email notifications');
  }
} else {
  console.log('⚠️  .env file not found');
  warnings.push('Create a .env file with DATABASE_URL (see .env.example)');
}

// Check 4: node_modules exists
if (fs.existsSync('node_modules')) {
  console.log('✅ Dependencies installed');
} else {
  console.log('❌ node_modules not found');
  errors.push('Run: npm install');
  allGood = false;
}

// Check 5: Database schema file exists
if (fs.existsSync('src/db/schema.ts')) {
  console.log('✅ Database schema found');
} else {
  console.log('❌ Database schema missing');
  errors.push('src/db/schema.ts is required');
  allGood = false;
}

// Check 6: next.config.ts has correct output mode
try {
  const nextConfig = fs.readFileSync('next.config.ts', 'utf8');
  if (nextConfig.includes('output:') && nextConfig.includes('standalone')) {
    console.log('✅ Next.js configured for standalone output');
  } else {
    console.log('⚠️  Next.js output mode may not be optimized');
    warnings.push('Ensure next.config.ts has output: "standalone"');
  }
} catch (e) {
  console.log('⚠️  Could not verify next.config.ts');
}

// Check 7: .gitignore exists
if (fs.existsSync('.gitignore')) {
  const gitignore = fs.readFileSync('.gitignore', 'utf8');
  if (gitignore.includes('.env')) {
    console.log('✅ .gitignore configured (protects .env)');
  } else {
    console.log('⚠️  .env not in .gitignore');
    warnings.push('Add .env to .gitignore to protect secrets');
  }
} else {
  console.log('⚠️  .gitignore not found');
  warnings.push('Create .gitignore to protect sensitive files');
}

// Summary
console.log('\n=====================================\n');

if (errors.length > 0) {
  console.log('❌ ERRORS (must fix before deploying):\n');
  errors.forEach((err, i) => console.log(`   ${i + 1}. ${err}`));
  console.log('');
}

if (warnings.length > 0) {
  console.log('⚠️  WARNINGS (recommended to fix):\n');
  warnings.forEach((warn, i) => console.log(`   ${i + 1}. ${warn}`));
  console.log('');
}

if (allGood && errors.length === 0) {
  console.log('🎉 All critical checks passed!\n');
  console.log('📋 Next steps:\n');
  console.log('   1. Run: npx drizzle-kit push (to set up database)');
  console.log('   2. Run: ./deploy.ps1 (Windows) or ./deploy.sh (Mac/Linux)');
  console.log('   3. Or push to GitHub and deploy via Netlify dashboard\n');
} else {
  console.log('⚠️  Please fix the errors above before deploying.\n');
  process.exit(1);
}

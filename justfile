
_default:
    just --list

# install dependencies
install:
    npm install

# run the dev server
dev:
    npm run dev

# type-check and build for production
build:
    npm run build

# preview the production build
preview:
    npm run preview

# run the test suite
test:
    npm run test

# format the codebase
fmt:
    npm run fmt

# lint, type-check and test
check:
    npm run check

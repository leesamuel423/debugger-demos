.PHONY: help test test-watch test-coverage clean install

help:
	@echo "Available commands:"
	@echo "  make help          - Show this help message"
	@echo "  make install       - Install npm dependencies"
	@echo "  make test          - Run all tests"
	@echo "  make test-watch    - Run tests in watch mode"
	@echo "  make test-coverage - Run tests with coverage report"
	@echo "  make test-demoN    - Run tests for a specific demo (e.g., make test-demo1)"
	@echo "  make clean         - Remove coverage reports and node_modules"

install:
	npm install

test:
	npm test

test-watch:
	npm test -- --watch

test-coverage:
	npm test -- --coverage

clean:
	rm -rf coverage node_modules

# Pattern rule for testing any demo file
# Usage: make test-demo1, make test-demo2, make test-demo15, etc.
test-demo%:
	npm test -- tests/demo$*.test.js
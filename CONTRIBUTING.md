# 🤝 Contributing to Street Classifier

First off, thank you for considering contributing to the **Street Classifier** project! It's people like you that make this project such a great tool.

---

## 📋 Table of Contents

- [Code of Conduct](#-code-of-conduct)
- [How Can I Contribute?](#-how-can-i-contribute)
- [Getting Started](#-getting-started)
- [Development Workflow](#-development-workflow)
- [Coding Standards](#-coding-standards)
- [Commit Guidelines](#-commit-guidelines)
- [Pull Request Process](#-pull-request-process)
- [Reporting Bugs](#-reporting-bugs)
- [Suggesting Enhancements](#-suggesting-enhancements)
- [Questions?](#-questions)

---

## 📖 Code of Conduct

This project and everyone participating in it is governed by our [Code of Conduct](CODE_OF_CONDUCT.md). By participating, you are expected to uphold this code. Please report unacceptable behavior to [eng7mi@gmail.com](mailto:eng7mi@gmail.com).

---

## 🚀 How Can I Contribute?

### 🐛 Reporting Bugs

Before creating bug reports, please check the issue list as you might find out that you don't need to create one. When you are creating a bug report, please include as many details as possible:

**Example Bug Report:**
```markdown
## Description
Brief description of the bug

## Steps to Reproduce
1. Open the application
2. Click on upload
3. Select an image
4. Observe the error

## Expected Behavior
What should happen

## Actual Behavior
What actually happened

## Screenshots
If applicable, add screenshots

## Environment
- OS: [e.g., Ubuntu 20.04]
- Python Version: [e.g., 3.11]
- Browser: [e.g., Chrome 120]
```

### 💡 Suggesting Enhancements

Enhancement suggestions are tracked as GitHub issues. When creating an enhancement suggestion, please include:

- **Clear description** of the enhancement
- **Step-by-step examples** of how it would work
- **Why this enhancement** would be useful
- **Possible implementation** details (optional)

### 🔧 Code Contributions

If you're interested in implementing a new feature or fixing a bug, here's how to get started:

1. **Choose an Issue** - Look for issues labeled `good first issue` or `help wanted`
2. **Ask Permission** - Comment on the issue to let us know you're working on it
3. **Fork the Repository** - Create your own copy to work on
4. **Create a Feature Branch** - Follow naming conventions
5. **Make Your Changes** - Write quality code
6. **Test Thoroughly** - Ensure everything works
7. **Submit a Pull Request** - Describe your changes clearly

---

## 🛠️ Getting Started

### Prerequisites

- Python 3.11 or higher
- Git
- GitHub account
- Text editor or IDE (VS Code recommended)

### Setting Up Development Environment

1. **Fork the Repository**
   - Click the "Fork" button on GitHub
   - This creates a copy under your account

2. **Clone Your Fork**
```bash
git clone https://github.com/YOUR_USERNAME/RoadSense-Lab.git
cd RoadSense-Lab
```

3. **Add Upstream Remote**
```bash
git remote add upstream https://github.com/Alqudimi/RoadSense-Lab.git
```

4. **Create Virtual Environment**
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

5. **Install Dependencies**
```bash
pip install -r requirements.txt
```

6. **Verify Installation**
```bash
python main.py
# Visit http://localhost:5000
```

---

## 📝 Development Workflow

### Creating a Feature Branch

```bash
# Update from upstream
git fetch upstream
git checkout upstream/main
git checkout -b feature/your-feature-name

# Or for bug fixes
git checkout -b fix/bug-description
```

### Branch Naming Conventions

- **Features**: `feature/description-of-feature`
- **Bug Fixes**: `fix/description-of-bug`
- **Documentation**: `docs/description-of-docs`
- **Performance**: `perf/description-of-optimization`
- **Refactoring**: `refactor/description-of-changes`

### Making Changes

1. **Backend Changes** (Python/FastAPI)
   - Modify files in the root directory or subdirectories
   - Ensure code follows PEP 8 standards
   - Add type hints where possible

2. **Frontend Changes** (HTML/CSS/JavaScript)
   - Modify files in `static/` directory
   - Maintain Arabic language support
   - Test on multiple screen sizes
   - Ensure animations remain smooth

3. **Model Changes**
   - Update model in `model/` directory
   - Update training notebook if necessary
   - Document any model architecture changes

---

## 💻 Coding Standards

### Python Code Style

We follow **PEP 8** guidelines with some additional standards:

```python
# ✅ Good
def classify_street_image(image_path: str) -> dict:
    """
    Classify a street image.
    
    Args:
        image_path: Path to the street image
        
    Returns:
        Dictionary containing classification results
    """
    # Implementation here
    pass

# ❌ Avoid
def classifyStreetImage(imagePath):
    # Implementation
    pass
```

### Formatting Tools

Use these tools to maintain code quality:

```bash
# Format code with Black
pip install black
black main.py

# Check style with Flake8
pip install flake8
flake8 main.py

# Type checking with mypy
pip install mypy
mypy main.py
```

### JavaScript Code Style

- Use **ES6+** syntax
- Use meaningful variable names
- Add comments for complex logic
- Keep functions small and focused

```javascript
// ✅ Good
function loadAndPreprocessImage(file) {
    const reader = new FileReader();
    reader.onload = (event) => {
        const imageData = event.target.result;
        processImage(imageData);
    };
    reader.readAsDataURL(file);
}

// ❌ Avoid
function f(file) {
    let r = new FileReader();
    r.onload = (e) => {
        let i = e.target.result;
        p(i);
    };
    r.readAsDataURL(file);
}
```

### CSS Best Practices

- Use meaningful class names
- Follow BEM naming convention for complex components
- Use CSS variables for colors and spacing
- Ensure responsive design

```css
/* ✅ Good */
.upload-area__input {
    border: 2px dashed var(--primary-color);
    padding: var(--spacing-md);
}

/* ❌ Avoid */
.a {
    border: 2px dashed #6366f1;
    padding: 1rem;
}
```

---

## 📮 Commit Guidelines

### Commit Message Format

```
<type>(<scope>): <subject>

<body>

<footer>
```

### Types

- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation only
- `style`: Changes that don't affect code meaning
- `refactor`: Code change without feature or bug fix
- `perf`: Performance improvement
- `test`: Adding or updating tests
- `chore`: Build, dependencies, or tooling

### Examples

```bash
git commit -m "feat(model): add confidence threshold adjustment"
git commit -m "fix(api): handle large file uploads correctly"
git commit -m "docs(readme): improve installation instructions"
git commit -m "style(css): apply consistent spacing"
git commit -m "refactor(script): simplify image preprocessing"
```

### Good Commit Messages

✅ **Do:**
- Use present tense ("Add feature" not "Added feature")
- Use imperative mood ("Move cursor to..." not "Moves cursor to...")
- Limit the first line to 72 characters
- Reference issues and pull requests liberally after the first line
- Be specific about what changed and why

❌ **Don't:**
- Use vague messages like "Update", "Fix stuff", "Improve code"
- Mix multiple unrelated changes in one commit
- Commit partial or broken code

---

## 🔄 Pull Request Process

### Before Submitting a PR

1. **Sync with Upstream**
```bash
git fetch upstream
git rebase upstream/main
```

2. **Run Tests**
```bash
# Test the application manually
python main.py
# Visit http://localhost:5000 and test thoroughly
```

3. **Check Code Quality**
```bash
black main.py
flake8 main.py
```

4. **Update Documentation**
   - Update README.md if needed
   - Update CHANGELOG.md with your changes
   - Add comments to complex code

### Creating a Pull Request

1. **Push to Your Fork**
```bash
git push origin feature/your-feature-name
```

2. **Open PR on GitHub**
   - Click "Compare & pull request"
   - Fill in the PR template
   - Link related issues

### PR Template

```markdown
## 📝 Description
Brief description of your changes

## 🎯 Related Issue
Fixes #123

## 🔍 Type of Change
- [ ] Bug fix (non-breaking change that fixes an issue)
- [ ] New feature (non-breaking change that adds functionality)
- [ ] Breaking change (fix or feature that causes existing functionality to change)
- [ ] Documentation update

## ✅ How Has This Been Tested?
Describe the tests you ran and how to reproduce them:
1. Test case 1
2. Test case 2

## 📸 Screenshots (if applicable)
Add screenshots or GIFs demonstrating the change

## 📋 Checklist
- [ ] My code follows the coding standards
- [ ] I have performed a self-review
- [ ] I have commented my code
- [ ] I have updated the documentation
- [ ] My changes generate no new warnings
- [ ] I have tested this on multiple browsers/devices
```

### PR Review Process

- At least one maintainer must review your PR
- Address any feedback promptly
- Keep commits clean and organized
- Be respectful and professional in discussions

---

## 🐛 Reporting Bugs

### Before Reporting

1. **Check Existing Issues** - Search the issue tracker
2. **Test with Latest Version** - Ensure the bug still exists
3. **Gather Information** - Collect error messages and logs

### Bug Report Template

```markdown
## 🐛 Bug Description
Clear and concise description of what the bug is

## 🔄 Steps to Reproduce
1. Go to '...'
2. Click on '....'
3. See error

## ✅ Expected Behavior
What should happen

## ❌ Current Behavior
What actually happens

## 💻 Environment
- OS: [e.g., Windows 10, Ubuntu 20.04, macOS Monterey]
- Browser: [e.g., Chrome 120, Firefox 121]
- Python Version: 3.11.x
- TensorFlow Version: 2.20.0

## 📎 Additional Context
Any other context about the problem

## 📸 Screenshots/Logs
Attach relevant screenshots or error logs
```

---

## 💡 Suggesting Enhancements

### Enhancement Template

```markdown
## 🚀 Enhancement Request
Clear description of the enhancement

## 📌 Motivation
Why would this be useful?

## 🎯 Proposed Solution
Your idea for the solution

## 🔄 Alternatives Considered
Other approaches you've thought about

## 📊 Additional Context
Any additional information
```

---

## 🎓 Guidelines

### Do's ✅

- ✅ Follow the coding standards
- ✅ Write clear commit messages
- ✅ Test your changes thoroughly
- ✅ Update documentation
- ✅ Be respectful and professional
- ✅ Ask questions if unsure
- ✅ Reference related issues
- ✅ Keep PRs focused and manageable

### Don'ts ❌

- ❌ Don't commit to main branch directly
- ❌ Don't submit large PRs without discussion
- ❌ Don't ignore code review comments
- ❌ Don't mix multiple features in one PR
- ❌ Don't skip testing
- ❌ Don't push incomplete code
- ❌ Don't use offensive language

---

## 📚 Resources

- [GitHub Help](https://help.github.com/)
- [PEP 8 Python Style Guide](https://pep8.org/)
- [FastAPI Documentation](https://fastapi.tiangeo.com/)
- [TensorFlow Documentation](https://www.tensorflow.org/)
- [Git Book](https://git-scm.com/book/en/v2)

---

## ❓ Questions?

- 📧 Email: [eng7mi@gmail.com](mailto:eng7mi@gmail.com)
- 💬 Open an issue with your question
- 📖 Check existing discussions
- 🌐 Visit our GitHub discussions page

---

## 🎉 Thank You!

Your contributions are valued and appreciated. Whether it's code, documentation, bug reports, or suggestions, you're helping make Street Classifier better for everyone!

**Happy Contributing!** 🚀

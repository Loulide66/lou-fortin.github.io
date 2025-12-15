# CLAUDE.md - AI Assistant Guide

## Repository Overview

**Repository**: lou-fortin.github.io
**Type**: GitHub Pages personal portfolio website
**Language**: French
**Purpose**: Student portfolio for BTS SIO SISR (Services Informatiques aux Organisations - Solutions d'Infrastructure, Systèmes et Réseaux)
**Deployment**: Automatic via GitHub Pages (any push to main branch deploys automatically)

## Codebase Structure

This is a **single-page application** with a minimalist structure:

```
lou-fortin.github.io/
├── index.html          # Main and only HTML file (contains all code)
└── .git/               # Git repository data
```

### Technology Stack

- **HTML5**: Semantic markup with modern standards
- **CSS3**: Embedded in `<style>` tag (lines 15-114)
  - Custom styles with CSS Grid and Flexbox
  - Responsive design patterns
  - Dark theme (#1a1a1a background, white text)
- **JavaScript**: Embedded in `<script>` tag (lines 277-310)
  - Vanilla JavaScript (no frameworks)
  - Event-driven interactions

### External Dependencies (CDN-based)

All dependencies are loaded via CDN (no local installation required):

1. **Bootstrap 5.3.3** (line 8)
   - Purpose: Responsive grid system and components
   - Usage: Layout, cards, navbar, forms

2. **Google Fonts - Poppins** (line 10)
   - Purpose: Modern typography
   - Weights: 400, 600, 700

3. **Font Awesome 6.5.1** (line 12)
   - Purpose: Icon library
   - Usage: Skills, tools, and navigation icons

4. **AOS (Animate On Scroll)** (line 14, 279)
   - Purpose: Scroll-triggered animations
   - Configured with 1200ms duration

## Key Architecture Decisions

### Single File Approach
- **Everything in one file**: HTML, CSS, and JavaScript are all in `index.html`
- **Why**: Simplicity, no build process needed, easy deployment
- **Trade-off**: Makes the file longer but easier to maintain for small projects

### Styling Strategy
- **Embedded CSS**: All styles in `<style>` tag
- **Dark Theme**: Background #1a1a1a with white text
- **Color Scheme**: Primary blue (#007bff), black backgrounds, white text
- **Responsive**: Mobile-first with Bootstrap grid + custom CSS Grid

### JavaScript Approach
- **No frameworks**: Pure vanilla JavaScript
- **Event-driven**: All interactivity via event listeners
- **Features implemented**:
  - Smooth scrolling navigation (lines 284-289)
  - Navbar background change on scroll (lines 292-294)
  - Form submission simulation (lines 297-300)
  - Project filter buttons (lines 303-309, logic not fully implemented)

## Content Structure

The portfolio is divided into these sections (accessible via navbar):

1. **Accueil** (Hero) - Landing with introduction
2. **À Propos** - About section
3. **BTS SIO** - Explanation of the degree program
4. **Compétences** - Technical skills (SISR focus)
5. **Outils** - Tools and software
6. **Parcours Pro** - Professional experience (stages/internships)
7. **Parcours Scolaire** - Academic background
8. **Projets** - Portfolio projects with filters
9. **Contact** - Contact form

## Development Conventions

### Content Language
- **Primary Language**: French
- **Target Audience**: French-speaking recruiters, professors, and industry professionals
- **Context**: French higher education system (BTS = Brevet de Technicien Supérieur)

### Placeholders to Replace
The following placeholders need to be customized by the student:

- `[Ton Nom]` - Student's name (appears in multiple locations)
- `[Description]` - Various descriptions for experiences and projects
- `[Nom Projet]` - Project names
- Skills, tools, and experience sections need expansion

### Code Style

**HTML:**
- 4-space indentation
- Semantic HTML5 elements (`<section>`, `<nav>`, `<footer>`)
- Bootstrap classes for layout (`container`, `row`, `col-md-*`)
- AOS data attributes for animations (`data-aos="fade-up"`)

**CSS:**
- Embedded in `<head>`
- BEM-like naming for custom classes
- Bootstrap overrides use `!important` where necessary
- Transition animations: 0.3s standard duration
- Fixed positioning for navbar (z-index: 1000)

**JavaScript:**
- ES6+ syntax (arrow functions, const/let, template literals)
- Event listeners added via `addEventListener()`
- QuerySelector API for DOM manipulation
- Console.log for debugging (line 307)

### Responsive Design
- **Mobile-first**: Bootstrap's responsive utilities
- **Breakpoints**: Bootstrap's default (sm, md, lg, xl)
- **Grid System**: CSS Grid for skills (`grid-template-columns: repeat(auto-fit, minmax(150px, 1fr))`)
- **Viewport Meta**: Present for mobile optimization (line 5)

## Visual Design Patterns

### Animations
- **AOS library**: Scroll-triggered animations on all major sections
- **Hover effects**:
  - Cards translate up 10px (line 87)
  - Skills scale to 1.05 (line 78)
- **Smooth scroll**: Native behavior via `scrollIntoView({ behavior: 'smooth' })` (line 287)

### Color Usage
- **Primary**: #007bff (Bootstrap blue) - CTAs, buttons, accents
- **Background**: #1a1a1a (near black)
- **Cards/Panels**: #333 (dark gray)
- **Text**: #fff (white)
- **Navbar**: rgba(0, 0, 0, 0.8) → #000 on scroll

### Layout Patterns
- **Hero**: Full viewport height (100vh) with centered content
- **Sections**: 100px vertical padding
- **Parallax**: Fixed background attachment on alternating sections
- **Grid**: Auto-fit responsive grid for skills and tools
- **Cards**: Consistent styling for projects and experiences

## Git Workflow

### Branch Strategy
- **Feature branches**: Use `claude/` prefix (e.g., `claude/claude-md-mj6ztlm41mbiqaec-iPLdl`)
- **Main branch**: Production branch (auto-deploys to GitHub Pages)
- **Current branch**: `claude/claude-md-mj6ztlm41mbiqaec-iPLdl`

### Commit Conventions
- Use clear, descriptive commit messages in English or French
- Format: `[Component/Section] Brief description`
- Examples:
  - `Update hero section with student information`
  - `Add new project cards to portfolio`
  - `Fix responsive layout for mobile devices`

### Push Protocol
- Always push to the specified Claude branch first
- Use: `git push -u origin claude/[branch-name]`
- Create PR to main branch for review before deployment
- Retry up to 4 times with exponential backoff on network errors (2s, 4s, 8s, 16s)

## Working with This Codebase

### When Making Changes

#### Adding Content
1. **Skills/Tools**: Add new `<div class="skill-item">` in the appropriate grid (lines 177-183 or 191-197)
2. **Projects**: Clone existing card structure (lines 239-247) and update content
3. **Experiences**: Follow card pattern in professional section (lines 207-214)
4. **Text Content**: Update placeholder text marked with `[brackets]` or `<!-- comments -->`

#### Styling Changes
- All CSS is in the `<style>` tag (lines 15-114)
- Maintain dark theme consistency
- Test responsive behavior at multiple breakpoints
- Keep existing transition timings consistent (0.3s for most effects)

#### JavaScript Features
- All JS is at the bottom before `</body>` (lines 280-310)
- Maintain vanilla JS approach (no framework dependencies)
- Keep event listeners organized by feature
- Test interactive elements (navbar, smooth scroll, form)

### Testing Checklist

Before committing changes, verify:

- [ ] **Responsive design**: Test on mobile, tablet, desktop viewports
- [ ] **Navigation**: All navbar links scroll to correct sections
- [ ] **Animations**: AOS animations trigger correctly on scroll
- [ ] **Interactive elements**: Hover effects, button clicks work
- [ ] **Form**: Contact form shows alert on submit
- [ ] **External resources**: CDN links load correctly
- [ ] **French language**: Content is grammatically correct
- [ ] **Accessibility**: Alt texts, semantic HTML maintained
- [ ] **Performance**: Page loads quickly, no console errors

### Common Tasks

#### Task: Update student information
1. Find all instances of `[Ton Nom]` (lines 6, 121, 144, 274)
2. Replace with actual name
3. Update hero intro text (line 145)
4. Commit: `Update personal information throughout portfolio`

#### Task: Add a new skill
1. Locate skills section (lines 177-183)
2. Add new skill-item div with Font Awesome icon
3. Ensure icon class exists in Font Awesome 6.5.1
4. Test hover effect
5. Commit: `Add [skill name] to competences section`

#### Task: Add a project
1. Locate projects section (lines 239-247)
2. Clone existing card structure
3. Update image URL, title, and description
4. Add appropriate filter class if implementing filters
5. Commit: `Add [project name] to portfolio projects`

#### Task: Implement project filters
1. Current state: Buttons exist but logic is placeholder (lines 303-309)
2. Add data attributes to project cards (e.g., `data-category="réseaux"`)
3. Implement filter logic in click handler
4. Show/hide cards based on selected filter
5. Commit: `Implement working project filter functionality`

### Performance Considerations

- **CDN Loading**: All external resources load from fast CDNs
- **No Build Step**: Instant deployment, no compilation needed
- **Image Optimization**: Uses Unsplash for placeholder images (update with optimized local images)
- **Minimal JavaScript**: ~30 lines of lightweight vanilla JS
- **CSS**: Embedded to save HTTP request

### Accessibility Guidelines

- Maintain semantic HTML structure
- Ensure sufficient color contrast (current dark theme is high contrast)
- Keep keyboard navigation functional (especially navbar)
- Add descriptive alt text when replacing placeholder images
- Maintain ARIA labels if adding dynamic content
- Test with screen readers if making structural changes

## Deployment

### GitHub Pages Configuration
- **Domain**: https://lou-fortin.github.io
- **Source**: Main branch, root directory
- **Process**: Automatic deployment on push to main
- **SSL**: Enabled by default on GitHub Pages
- **Custom domain**: Can be configured in repository settings

### Pre-Deployment Checklist
- [ ] All placeholder text replaced with real content
- [ ] Personal information updated
- [ ] Images replaced with appropriate portfolio images
- [ ] Contact form configured (currently just alerts)
- [ ] Social media links added if desired
- [ ] Professional review of French grammar
- [ ] Cross-browser testing (Chrome, Firefox, Safari, Edge)
- [ ] Mobile device testing
- [ ] SEO meta tags reviewed

## Context for AI Assistants

### Student Context
- **Program**: BTS SIO (2-year technical degree in IT)
- **Specialization**: SISR (Infrastructure, Systems, and Networks)
- **Level**: 2nd year student
- **Focus Areas**: Network administration, system administration, IT infrastructure, security
- **Career Goals**: Network administrator, systems administrator, infrastructure technician

### Cultural Context
- **French Education**: BTS is a vocational degree in France
- **Professional Standards**: Formal tone appropriate for recruiters
- **Industry Terms**: Use French IT terminology (e.g., "réseaux" not "networks" in content)

### When Assisting
1. **Preserve French content**: Don't translate to English without permission
2. **Maintain professional tone**: This is a portfolio for job/internship applications
3. **SISR focus**: Emphasize infrastructure, networks, systems over development
4. **Student-appropriate**: Don't add exaggerated claims or senior-level skills
5. **Keep it simple**: This is a single-page site, don't over-engineer
6. **Test everything**: Students may not catch technical errors
7. **Accessibility matters**: This portfolio should be inclusive

## Troubleshooting

### Common Issues

**Issue**: Navbar not changing color on scroll
**Solution**: Check that JavaScript is executing, verify scroll event listener (lines 292-294)

**Issue**: Smooth scrolling not working
**Solution**: Verify preventDefault is called (line 286), check href attributes match section IDs

**Issue**: AOS animations not triggering
**Solution**: Ensure AOS.init() is called (line 281), verify CDN link loaded (line 14)

**Issue**: Parallax effect not working
**Solution**: Check browser support for `background-attachment: fixed` (some mobile browsers don't support it)

**Issue**: Bootstrap styles not applying
**Solution**: Verify CDN link (line 8), check class names match Bootstrap 5.3.3 documentation

**Issue**: Icons not showing
**Solution**: Verify Font Awesome CDN (line 12), check icon class names in Font Awesome 6.5.1 docs

## Resources

### Documentation Links
- [Bootstrap 5.3 Docs](https://getbootstrap.com/docs/5.3/)
- [Font Awesome 6 Icons](https://fontawesome.com/icons)
- [AOS Animation Library](https://michalsnik.github.io/aos/)
- [GitHub Pages Docs](https://docs.github.com/en/pages)
- [MDN Web Docs](https://developer.mozilla.org/)

### Related Files
- `index.html` - The entire application (only file in repo)

## Version History

- **2025-12-15**: Initial repository analysis and CLAUDE.md creation
- **Current State**: Template with placeholders, awaiting student customization

## Notes for Future Development

### Potential Enhancements
- Separate CSS into external file as site grows
- Separate JavaScript into external file
- Implement actual contact form backend (emailjs, formspree, etc.)
- Add real project images and descriptions
- Complete project filter functionality
- Add more sections (certifications, blog, etc.)
- Implement dark/light mode toggle
- Add language switcher (French/English)
- Optimize for SEO with meta descriptions
- Add Google Analytics or privacy-friendly alternative

### Keep Simple
This is a student portfolio that should remain maintainable by the student. Don't add:
- Build processes without good reason
- Complex frameworks for simple tasks
- Over-engineered solutions
- Dependencies that require maintenance

---

**Last Updated**: 2025-12-15
**Maintained By**: AI Assistant (Claude)
**For Questions**: Review this document first, then consult MDN or Bootstrap docs

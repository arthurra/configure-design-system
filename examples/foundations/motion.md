## Accessibility

- The reset in `src/base/_reset.scss` has a rule for `prefers-reduced-motion: reduce`. The rule cuts each transition and each animation to an instant.
- The rule also lets an animation run only one time, so an animation that repeats stops.
- The rule applies to all elements. A new component gets it without more work.
- Smooth scroll is off when the user asks for reduced motion.


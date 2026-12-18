## Exceptions

Two components set a time that does not use the token.

- The loading spinner has a cycle of 2 seconds, and its squares start 0.1 to 0.4 seconds apart.
- The confirmation tooltip (`tooltip--alert`) shows for 2 seconds, after a delay of 200ms.

## Accessibility

- The reset in `src/base/_reset.scss` has a rule for `prefers-reduced-motion: reduce`. The rule cuts each transition and each animation to an instant.
- The rule also lets an animation run only one time, so an animation that repeats stops.
- The rule applies to all elements. A new component gets it without more work.
- Smooth scroll is off when the user asks for reduced motion.


# Theming

The theme uses Tailwind CSS v4 tokens defined as CSS custom properties in
`src/index.css`. shadcn/ui maps those tokens to utilities such as
`bg-background`, `text-foreground`, `bg-card` and `border-border`.

## Light and dark mode

- Light values live under `:root`.
- Dark values live under `.dark`.
- `src/lib/theme.ts` toggles the `dark` class on `<html>` and resolves the
  `system` option with `prefers-color-scheme`.
- Any theme switcher UI should call `setTheme('light' | 'dark' | 'system')`.

Never hardcode colors in components. If a new color is needed, add a token in
`src/index.css` and use it through a Tailwind utility.

`--destructive-strong` is a darker (light theme) and lighter (dark theme)
variant of `--destructive` for text on tinted destructive backgrounds, such as
the `destructive` badge. Use `text-destructive` on neutral surfaces and
`text-destructive-strong` only when the background already carries the
destructive tint.

## Changing the preset

The project was initialized with the shadcn/ui **Nova** preset
(`radix` base, Lucide icons, Geist font). To apply another preset:

```bash
npx shadcn@latest apply <preset-code>
```

The CLI rewrites the tokens in `src/index.css`. Review the diff before
committing.

## Typography and spacing

- Font family, radius and chart colors are theme tokens. Do not scatter
  arbitrary values through components.
- Keep the type scale consistent across blocks and dashboard pages.

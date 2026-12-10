HERO DIAGRAM
============

The front-page hero renders a built-in animated data-flow diagram
(private model infra -> LiteLLM gateway -> MCP servers -> applications ->
Langfuse -> AI agents) plus a "Teams Adopting AI" panel, over the red
backdrop. To swap in your own static image instead:

The front page hero looks for this file:

    public/images/hero-flowchart.png

Drop your flowchart there (PNG, JPG, WebP or SVG) and it replaces the placeholder
slot automatically — no code change, no rebuild of the component.

- It is rendered over the right ~60% of the stepped hero panel (object-cover),
  on top of the red studio backdrop (public/images/hero-bg.jpg).
- A dark left-to-right gradient is layered over everything so the headline stays
  readable — keep the densest part of the diagram on the right two-thirds, and
  avoid pure white fills (they will fight the headline).
- To change the red backdrop itself, replace public/images/hero-bg.jpg (1920x1080).
- A different path/filename can be set with VITE_HERO_FLOWCHART=/images/other.svg

Until the file exists, the hero shows a blueprint-style placeholder slot.

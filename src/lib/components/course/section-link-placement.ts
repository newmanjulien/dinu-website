export function observeSectionLinkPlacement(
  root: HTMLElement,
  onTrailingChange: (trailing: boolean) => void,
  { mobileLeadingOffset = 1.15 }: { mobileLeadingOffset?: number } = {}
): () => void {
  let resizeFrame: number | undefined;

  function isHeadingClipped(heading: HTMLElement): boolean {
    const fontSize = parseFloat(window.getComputedStyle(heading).fontSize);
    const leadingOffset = window.matchMedia('(max-width: 767px)').matches ? mobileLeadingOffset : 1.15;
    const leadingLeft = heading.getBoundingClientRect().left - fontSize * leadingOffset;
    if (leadingLeft < 0) return true;

    for (
      let ancestor = heading.parentElement;
      ancestor && ancestor !== document.body;
      ancestor = ancestor.parentElement
    ) {
      if (
        window.getComputedStyle(ancestor).overflowX !== 'visible' &&
        leadingLeft < ancestor.getBoundingClientRect().left
      ) {
        return true;
      }
    }
    return false;
  }

  function updateLinkPlacement() {
    const headings = Array.from(
      root.querySelectorAll<HTMLAnchorElement>('[data-course-section-link]'),
      (anchor) => anchor.parentElement
    ).filter((heading): heading is HTMLElement => heading !== null);

    onTrailingChange(headings.some(isHeadingClipped));
  }

  function onResize() {
    if (resizeFrame !== undefined) window.cancelAnimationFrame(resizeFrame);
    resizeFrame = window.requestAnimationFrame(() => {
      resizeFrame = undefined;
      updateLinkPlacement();
    });
  }

  updateLinkPlacement();
  const placementTimer = window.setTimeout(updateLinkPlacement, 1500);
  const hashTimer = window.setTimeout(() => {
    if (window.scrollY >= 4) return;
    let id: string;
    try {
      id = decodeURIComponent(window.location.hash.replace(/^#/, ''));
    } catch {
      return;
    }
    if (!id) return;
    const heading = document.getElementById(id);
    if (heading && root.contains(heading)) heading.scrollIntoView({ block: 'start' });
  }, 600);

  window.addEventListener('resize', onResize, { passive: true });

  return () => {
    window.clearTimeout(placementTimer);
    window.clearTimeout(hashTimer);
    if (resizeFrame !== undefined) window.cancelAnimationFrame(resizeFrame);
    window.removeEventListener('resize', onResize);
  };
}

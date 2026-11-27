import gsap from 'gsap';

const FACE_DOWN = 'is-face-down';

/** Ring phase: cards fan out into a spinning circle. */
const RING_OPEN = 0.45;
const RING_SPIN = 0.9;
/** Seconds between two consecutive cards leaving the ring. */
const DEAL_INTERVAL = 0.05;
const FLIGHT = 0.55;

/** Deck position and size, relative to the grid (stable while scrolling). */
export interface DeckRect {
  left: number;
  top: number;
  width: number;
  height: number;
}

export interface Deck {
  rect: DeckRect;
  /**
   * Re-measures the layout and re-stacks the waiting deck. Call it on resize
   * (zoom changes the layout too); it updates `rect` in place.
   */
  relayout: () => void;
  /** Fans the deck into a spinning ring, then deals every card to its slot in random order. */
  shuffleAndDeal: (onDone?: () => void) => gsap.core.Timeline;
}

/**
 * Gathers the cards into a face-down deck centred over the grid and waits.
 * Call `shuffleAndDeal` on the returned deck to play the rest.
 *
 * Slots are measured from the real layout, so it works with any number of
 * columns (desktop, tablet, mobile).
 */
export function gatherDeck(grid: HTMLElement, cards: HTMLElement[], onReady?: (deck: Deck) => void): Deck {
  // Vertical deck position, relative to the grid: middle of its visible part
  // when the deck appears. Kept on relayout so the deck does not jump around.
  const g = grid.getBoundingClientRect();
  const deckYAtStart = (g.top + Math.min(g.bottom, window.innerHeight)) / 2 - g.top;

  let home = new Map<HTMLElement, { x: number; y: number }>();
  let cardW = 0;
  let cardH = 0;
  let rect: DeckRect = { left: 0, top: 0, width: 0, height: 0 };

  // Offsets from each card's grid slot to the deck centre. offsetLeft/Top give
  // the layout position and ignore transforms, so this works while the cards
  // are already moved onto the deck.
  const measure = () => {
    cardW = cards[0].offsetWidth;
    cardH = cards[0].offsetHeight;
    const deckX = grid.clientWidth / 2;
    const deckY = Math.min(Math.max(deckYAtStart, cardH / 2), grid.clientHeight - cardH / 2);
    home = new Map(cards.map((card) => [card, {
      x: deckX - (card.offsetLeft + card.offsetWidth / 2),
      y: deckY - (card.offsetTop + card.offsetHeight / 2),
    }]));
    rect = { left: deckX - cardW / 2, top: deckY - cardH / 2, width: cardW, height: cardH };
  };
  measure();

  // `order[0]` is the top of the deck.
  const order = [...cards];

  const stack = (list: HTMLElement[]) =>
    list.forEach((card, i) => {
      const h = home.get(card)!;
      const depth = list.length - i;
      gsap.set(card, {
        x: h.x,
        y: h.y - depth * 1.5, // stack thickness
        zIndex: 100 + depth,
      });
    });

  cards.forEach((card) => {
    card.classList.add(FACE_DOWN);
    gsap.set(card, {
      rotation: gsap.utils.random(-4, 4),
      scale: 0.92,
      transformPerspective: 1000,
      opacity: 0,
    });
  });
  stack(order);

  const deck: Deck = {
    rect,
    relayout: () => {
      measure();
      stack(order);
      deck.rect = rect;
    },
    shuffleAndDeal: (onDone) => {
      const tl = gsap.timeline({
        onComplete: () => {
          gsap.set(cards, { clearProps: 'transform,zIndex' });
          onDone?.();
        },
      });

      // 1. Ring: cards fan out from the deck into a spinning ellipse.
      const n = order.length;
      const radiusX = cardW * 1.15;
      const radiusY = cardW * 0.8;
      const ring = { open: 0, spin: 0 };
      const placeOnRing = () => {
        order.forEach((card, i) => {
          const h = home.get(card)!;
          const angle = (i / n) * Math.PI * 2 + ring.spin;
          const sin = Math.sin(angle);
          gsap.set(card, {
            x: h.x + Math.cos(angle) * radiusX * ring.open,
            y: h.y + sin * radiusY * ring.open,
            // Point outwards like a fan, and shrink so the ring fits.
            rotation: ((angle * 180) / Math.PI + 90) * ring.open,
            scale: 0.92 - 0.24 * ring.open,
            // Cards at the bottom of the ellipse sit in front.
            zIndex: 100 + Math.round((sin + 1) * 10),
          });
        });
      };

      tl.to(ring, { open: 1, duration: RING_OPEN, ease: 'back.out(1.4)', onUpdate: placeOnRing }, 0)
        .to(ring, { spin: Math.PI * 1.1, duration: RING_OPEN + RING_SPIN, ease: 'power2.inOut', onUpdate: placeOnRing }, 0);

      // 2. Deal from the ring in random order: fly to the slot, flip on landing.
      const dealOrder = gsap.utils.shuffle([...order]);
      tl.addLabel('deal', RING_OPEN + RING_SPIN);
      dealOrder.forEach((card, i) => {
        const start = `deal+=${i * DEAL_INTERVAL}`;
        const flipAt = `deal+=${i * DEAL_INTERVAL + FLIGHT - 0.12}`;
        const landed = `deal+=${i * DEAL_INTERVAL + FLIGHT}`;

        tl.set(card, { zIndex: 150 + i }, start) // in flight, above the ring
          .to(card, { x: 0, y: 0, rotation: 0, scale: 1, duration: FLIGHT, ease: 'power3.out' }, start)
          .to(card, { rotationY: 90, duration: 0.12, ease: 'power1.in' }, flipAt)
          .call(() => card.classList.remove(FACE_DOWN), [], landed)
          .set(card, { rotationY: -90, zIndex: 1 }, landed)
          .to(card, { rotationY: 0, duration: 0.24, ease: 'back.out(2.2)' }, landed);
      });

      return tl;
    },
  };

  // The deck drops in, then waits for the click.
  gsap.timeline({ onComplete: () => onReady?.(deck) })
    .from(cards, { y: '-=40', duration: 0.5, ease: 'power3.out', stagger: { each: 0.015, from: 'end' } })
    .to(cards, { opacity: 1, duration: 0.3, stagger: { each: 0.015, from: 'end' } }, '<');

  return deck;
}

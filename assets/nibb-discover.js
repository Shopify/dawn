if (!customElements.get('nibb-discover')) {
  customElements.define('nibb-discover', class extends HTMLElement {
    connectedCallback() {
      if (this.bound) return;
      this.bound = true;
      const controls = this.querySelector('.nb-choices');
      const buttons = [...controls.querySelectorAll('button')];
      const shuffle = controls.querySelector('[data-random]');
      const label = shuffle.querySelector('span');
      const original = label.textContent;
      const panels = [...this.querySelectorAll('[data-panel]')];
      const items = [...this.querySelectorAll('[data-item]')];
      const pool = items.filter(item => item.hasAttribute('data-ready'));
      let previous;
      const select = button => {
        const random = button === shuffle;
        const choices = pool.filter(item => item.dataset.item !== previous);
        const pick = choices[Math.floor(Math.random() * choices.length)] || pool[0];
        if (random && !pick) return;
        buttons.forEach(b => b.setAttribute('aria-pressed', String(b === button)));
        panels.forEach(panel => {
          panel.hidden = random ? !panel.contains(pick) : panel.dataset.panel !== button.dataset.flavour;
          panel.classList.toggle('nb-single', random);
        });
        items.forEach(item => { item.hidden = random && item !== pick; });
        if (random) previous = pick.dataset.item;
        label.textContent = random ? this.dataset.again : original;
      };
      shuffle.hidden = !pool.length;
      if (!panels.length) return;
      controls.hidden = false;
      buttons[0].setAttribute('aria-pressed', 'true');
      buttons.forEach(button => button.addEventListener('click', () => select(button)));
      this.addEventListener('shopify:block:select', e => {
        const target = buttons.find(b => b.dataset.flavour === e.detail.blockId);
        if (target) select(target);
      });
    }
  });
}

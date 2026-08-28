export const SCROLL_CONFIG = {
  // Base durations for standard sections in the master timeline
  PHASE_ENTER: 25,
  PHASE_HOLD: 50,
  PHASE_EXIT: 25,
  
  // Custom offsets and durations that were previously hardcoded in negative margins
  HERO_HOLD: 25, // Custom shorter hold for hero since it has no enter animation
  SERVICES_EARLY_START: 0, // Set to 0 so it doesn't overlap with Projects' exit
  
  // Total duration for a standard section
  get STANDARD_SECTION_DURATION() {
    return this.PHASE_ENTER + this.PHASE_HOLD + this.PHASE_EXIT; // 100
  },

  // Timings for the master timeline
  get TIMINGS() {
    const heroStart = 0;
    const heroDuration = this.HERO_HOLD + this.PHASE_EXIT; // e.g. 25 + 25 = 50
    const projectsStart = heroStart + heroDuration; 
    const servicesStart = projectsStart + this.STANDARD_SECTION_DURATION - this.SERVICES_EARLY_START; // 50 + 100 - 15 = 135
    const aboutStart = servicesStart + this.PHASE_ENTER; // 150 + 25 = 175
    const contactStart = aboutStart + 215; // About duration is 215, so contact starts at 390

    return {
      HERO: heroStart,
      PROJECTS: projectsStart,
      SERVICES: servicesStart,
      ABOUT: aboutStart,
      CONTACT: contactStart,
      TOTAL_DURATION: contactStart + 50 // Exactly ends with animation, no extra hold.
    }
  },

  // Exact start positions where the visual entrance of a section begins (used for hash changes)
  get HASH_CHANGE_POSITIONS() {
    const timings = this.TIMINGS;
    return {
      '#intro': 0,
      '#projects': timings.PROJECTS,
      '#services': timings.SERVICES,
      // About timeline starts at 210, but visually waits 85 units (delay + drawer wait) before dust particle appears
      '#about': timings.ABOUT + 85,
      '#contact': timings.CONTACT,
    }
  },

  // Exact positions where a section is considered "100% open" (used for autoscroll clicks)
  get FULLY_OPEN_POSITIONS() {
    const timings = this.TIMINGS;
    return {
      '#intro': timings.HERO,
      // Projects wait includes PHASE_ENTER (25) + 3 units of HOLD for the screen HTML to fade in completely
      '#projects': timings.PROJECTS + this.PHASE_ENTER + 3,
      '#services': timings.SERVICES + this.PHASE_ENTER,
      // About wait is 85 + 4 (stagger) + 6 (zoom in) + 10 (fade out) = 105 units into its timeline
      '#about': timings.ABOUT + 105,
      // Contact animation completes perfectly at 50 units
      '#contact': timings.CONTACT + 50,
    }
  },

  getOpenScrollPosition(hash: string): number {
    const openPos = this.FULLY_OPEN_POSITIONS[hash as keyof typeof this.FULLY_OPEN_POSITIONS];
    return (openPos !== undefined ? openPos : this.FULLY_OPEN_POSITIONS['#intro']) * 10;
  },

  getSectionFromScrollPosition(scrollY: number): string {
    const scrollUnit = scrollY / 10;
    const pos = this.HASH_CHANGE_POSITIONS;
    
    if (scrollUnit >= pos['#contact']) return '#contact';
    if (scrollUnit >= pos['#about']) return '#about';
    if (scrollUnit >= pos['#services']) return '#services';
    if (scrollUnit >= pos['#projects']) return '#projects';
    return '#intro';
  }
}


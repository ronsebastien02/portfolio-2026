// Global motion choreography for Jauhar Zahron Portfolio (single GSAP ticker clock).
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ease,
  isMobile,
  isTouch,
  onPage,
  prefersReducedMotion,
  setLoaderFormat,
  setTransition,
  startScroll,
  stopScroll,
} from '../engine';

gsap.registerPlugin(ScrollTrigger);

interface ClientProject {
  id: string;
  index: string;
  client: string;
  title: string;
  category: string;
  categoryLabel: string;
  industry: string;
  duration: string;
  role: string;
  tools: string;
  credit: string;
  summary: string;
  posterUrl: string;
  videoUrl: string;
  caseUrl: string;
}

function registerButtonFill() {
  onPage(() => {
    if (isTouch() || prefersReducedMotion()) return;
    const off: (() => void)[] = [];

    document.querySelectorAll<HTMLElement>('[data-fill]').forEach((btn) => {
      const fill = btn.querySelector<HTMLElement>('.btn__fill');
      if (!fill) return;
      const from = (e: PointerEvent) => {
        const r = btn.getBoundingClientRect();
        return `${e.clientX - r.left}px ${e.clientY - r.top}px`;
      };
      let closed = true;
      const open = (at: string) => {
        if (closed) gsap.set(fill, { clipPath: `circle(0% at ${at})` });
        closed = false;
        btn.classList.add('is-filled');
        gsap.to(fill, {
          clipPath: `circle(155% at ${at})`,
          duration: 0.55,
          ease: ease.soft,
          overwrite: true,
        });
      };
      const close = (at: string) => {
        btn.classList.remove('is-filled');
        gsap.to(fill, {
          clipPath: `circle(0% at ${at})`,
          duration: 0.45,
          ease: ease.soft,
          overwrite: true,
          onComplete: () => {
            closed = true;
          },
        });
      };

      const enter = (e: PointerEvent) => open(from(e));
      const leave = (e: PointerEvent) => close(from(e));
      const focus = () => btn.matches(':focus-visible') && open('50% 50%');
      const blur = () => close('50% 50%');

      btn.addEventListener('pointerenter', enter);
      btn.addEventListener('pointerleave', leave);
      btn.addEventListener('focus', focus);
      btn.addEventListener('blur', blur);

      off.push(() => {
        btn.removeEventListener('pointerenter', enter);
        btn.removeEventListener('pointerleave', leave);
        btn.removeEventListener('focus', focus);
        btn.removeEventListener('blur', blur);
      });
    });

    return () => off.forEach((fn) => fn());
  });
}

// Visitor's own local live clock (detects visitor's browser timezone automatically)
function registerVisitorClock() {
  onPage(() => {
    const clockEl = document.querySelector<HTMLElement>('[data-visitor-clock]');
    if (!clockEl) return;

    const update = () => {
      try {
        const now = new Date();
        const timeStr = new Intl.DateTimeFormat(undefined, {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        }).format(now);

        const tzPart = new Intl.DateTimeFormat('en-US', {
          timeZoneName: 'short',
        })
          .formatToParts(now)
          .find((p) => p.type === 'timeZoneName')?.value;

        clockEl.textContent = tzPart ? `${timeStr} ${tzPart}` : timeStr;
        clockEl.setAttribute('datetime', now.toISOString());
      } catch {
        clockEl.textContent = new Date().toLocaleTimeString();
      }
    };

    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  });
}

// Infinite seamless Conveyor Belt carousel in Hero:
// - GPU-composited (force3D: true) for silky 60-144 FPS motion
// - Smoothly brakes to a COMPLETE STOP (timeScale: 0) on hover so there is ZERO stuttering
// - Resumes smoothly on leave and pauses off-screen
function registerConveyorBelt() {
  onPage(() => {
    const viewport = document.querySelector<HTMLElement>('[data-conveyor-viewport]');
    const track = document.querySelector<HTMLElement>('[data-conveyor-track]');
    if (!viewport || !track || prefersReducedMotion() || isMobile()) return;

    const loop = gsap.to(track, {
      xPercent: -50,
      duration: 30,
      ease: 'none',
      repeat: -1,
      force3D: true,
    });

    const stopBelt = () => {
      gsap.to(loop, { timeScale: 0, duration: 0.42, ease: ease.soft, overwrite: true });
    };
    const resumeBelt = () => {
      gsap.to(loop, { timeScale: 1, duration: 0.65, ease: 'power2.out', overwrite: true });
    };

    viewport.addEventListener('pointerenter', stopBelt);
    viewport.addEventListener('pointerleave', resumeBelt);
    viewport.addEventListener('focusin', stopBelt);
    viewport.addEventListener('focusout', resumeBelt);

    const st = ScrollTrigger.create({
      trigger: viewport,
      start: 'top bottom',
      end: 'bottom top',
      onToggle: (self) => {
        if (self.isActive) loop.play();
        else loop.pause();
      },
    });

    return () => {
      viewport.removeEventListener('pointerenter', stopBelt);
      viewport.removeEventListener('pointerleave', resumeBelt);
      viewport.removeEventListener('focusin', stopBelt);
      viewport.removeEventListener('focusout', resumeBelt);
      st.kill();
      loop.kill();
    };
  });
}

// Viewport-aware silent auto-play controller for 6-second Cloudflare R2 hook loops
// Loads lazily when entering viewport, fades in smoothly once playable, pauses off-screen,
// and respects prefers-reduced-motion cleanly.
function registerAutoplayPreviews() {
  onPage(() => {
    if (prefersReducedMotion()) return;
    const videos = Array.from(document.querySelectorAll<HTMLVideoElement>('video[data-autoplay-preview]'));
    if (!videos.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const vid = entry.target as HTMLVideoElement;
          const src = vid.dataset.src;
          if (!src) return;

          if (entry.isIntersecting) {
            if (!vid.src) {
              vid.addEventListener(
                'canplay',
                () => {
                  vid.style.opacity = '1';
                },
                { once: true }
              );
              vid.src = src;
            }
            vid.play().catch(() => {});
          } else {
            if (!vid.paused) vid.pause();
          }
        });
      },
      { rootMargin: '160px 0px' }
    );

    videos.forEach((v) => io.observe(v));
    return () => {
      io.disconnect();
      videos.forEach((v) => v.pause());
    };
  });
}

// Single-clock SMPTE timecode & playhead driver for Case Study pages
function registerCaseTimelineDriver() {
  onPage(() => {
    const stage = document.querySelector<HTMLElement>('[data-cutting-stage]');
    const tcEl = document.querySelector<HTMLElement>('[data-smpte]');
    const playhead = document.querySelector<HTMLElement>('[data-playhead]');
    if (!stage || (!tcEl && !playhead) || prefersReducedMotion()) return;

    let frameAcc = 0;
    let lastRendered = -1;
    let active = true;

    const tick = () => {
      if (!active) return;
      const ratio = gsap.ticker.deltaRatio(60);
      frameAcc += (24 / 60) * ratio;
      const totalFrames = Math.floor(frameAcc) % (24 * 60 * 60);

      if (tcEl && totalFrames !== lastRendered) {
        lastRendered = totalFrames;
        const ff = totalFrames % 24;
        const ss = Math.floor(totalFrames / 24) % 60;
        const mm = Math.floor(totalFrames / (24 * 60)) % 60;
        tcEl.textContent = `00:${String(mm).padStart(2, '0')}:${String(ss).padStart(2, '0')}:${String(ff).padStart(2, '0')}`;
      }

      if (playhead) {
        const cycle = (frameAcc % (24 * 8)) / (24 * 8);
        playhead.style.transform = `scaleX(${cycle.toFixed(4)})`;
      }
    };

    gsap.ticker.add(tick);
    const st = ScrollTrigger.create({
      trigger: stage,
      start: 'top bottom',
      end: 'bottom top',
      onToggle: (self) => {
        active = self.isActive;
      },
    });

    return () => {
      gsap.ticker.remove(tick);
      st.kill();
    };
  });
}

// Interactive widgets: hover R2 preview, works filters, lightbox details modal, email copy, Jakarta clock
function registerPortfolioControls() {
  onPage(() => {
    const cleanups: (() => void)[] = [];

    // 1. Lazy hover-to-preview when Cloudflare R2 URL is present
    if (!isTouch()) {
      document.querySelectorAll<HTMLElement>('[data-hover-video]').forEach((card) => {
        const url = card.getAttribute('data-hover-video');
        const vid = card.querySelector<HTMLVideoElement>('[data-preview-video]');
        if (!url || !vid) return;

        const onEnter = () => {
          if (!vid.src) vid.src = url;
          vid
            .play()
            .then(() => {
              vid.style.opacity = '1';
            })
            .catch(() => {});
        };
        const onLeave = () => {
          vid.pause();
          vid.style.opacity = '0';
        };
        card.addEventListener('pointerenter', onEnter);
        card.addEventListener('pointerleave', onLeave);
        cleanups.push(() => {
          card.removeEventListener('pointerenter', onEnter);
          card.removeEventListener('pointerleave', onLeave);
        });
      });
    }

    // 2. Works deliverable filter tabs
    const filterButtons = document.querySelectorAll<HTMLButtonElement>('[data-filter-btn]');
    const projectCards = document.querySelectorAll<HTMLElement>('[data-project-card]');
    filterButtons.forEach((btn) => {
      const onFilter = () => {
        const selected = btn.getAttribute('data-filter-btn') || 'all';
        filterButtons.forEach((b) => {
          const active = b === btn;
          b.setAttribute('aria-selected', String(active));
          b.classList.toggle('is-active', active);
        });
        projectCards.forEach((card) => {
          const cat = card.getAttribute('data-category');
          const show = selected === 'all' || cat === selected;
          card.classList.toggle('hidden', !show);
        });
        requestAnimationFrame(() => ScrollTrigger.refresh());
      };
      btn.addEventListener('click', onFilter);
      cleanups.push(() => btn.removeEventListener('click', onFilter));
    });

    // 3. Copy email button
    const copyBtn = document.getElementById('copy-email-btn');
    if (copyBtn) {
      const onCopy = async () => {
        const email = copyBtn.getAttribute('data-email') || '';
        const def = copyBtn.getAttribute('data-label-default') || 'Copy';
        const done = copyBtn.getAttribute('data-label-copied') || 'Copied';
        try {
          await navigator.clipboard.writeText(email);
          const span = copyBtn.querySelector('[data-copy-label]');
          if (span) span.textContent = done;
          setTimeout(() => {
            if (span) span.textContent = def;
          }, 1800);
        } catch {
          location.href = `mailto:${email}`;
        }
      };
      copyBtn.addEventListener('click', onCopy);
      cleanups.push(() => copyBtn.removeEventListener('click', onCopy));
    }

    // 4. Jakarta local time in footer (helps global clients compare timezone with Jauhar)
    const clockEl = document.querySelector<HTMLElement>('[data-jakarta-time]');
    if (clockEl) {
      const updateClock = () => {
        try {
          const now = new Intl.DateTimeFormat('en-GB', {
            timeZone: 'Asia/Jakarta',
            hour: '2-digit',
            minute: '2-digit',
            hour12: false,
          }).format(new Date());
          clockEl.textContent = `Jakarta ${now} WIB`;
        } catch {
          clockEl.textContent = 'Jakarta UTC+7';
        }
      };
      updateClock();
      const id = window.setInterval(updateClock, 30000);
      cleanups.push(() => window.clearInterval(id));
    }

    // 5. 9:16 Cinema Lightbox ("Details") Modal
    const modal = document.getElementById('video-lightbox');
    const dataScript = document.getElementById('portfolio-projects-json');
    if (modal && dataScript?.textContent) {
      let payload: { projects: ClientProject[]; showreel: ClientProject } | null = null;
      try {
        payload = JSON.parse(dataScript.textContent);
      } catch {
        payload = null;
      }

      if (payload) {
        const projectsData = payload.projects;
        const showreelData = payload.showreel;
        let currentIndex = 0;

        const videoEl = document.getElementById('lb-video') as HTMLVideoElement | null;
        const placeholderEl = document.getElementById('lb-placeholder');
        const posterEl = document.getElementById('lb-poster') as HTMLImageElement | null;
        const controlsEl = document.getElementById('lb-controls');
        const playToggle = document.getElementById('lb-play-toggle');
        const muteToggle = document.getElementById('lb-mute-toggle');
        const progressTrack = document.getElementById('lb-progress-track');
        const progressFill = document.getElementById('lb-progress-fill');
        const timecodeEl = document.getElementById('lb-timecode');

        const elIdx = document.getElementById('lb-index');
        const elCategory = document.getElementById('lb-category');
        const elTitle = document.getElementById('lb-title');
        const elSummary = document.getElementById('lb-summary');
        const elClient = document.getElementById('lb-client');
        const elIndustry = document.getElementById('lb-industry');
        const elRole = document.getElementById('lb-role');
        const elTools = document.getElementById('lb-tools');
        const elCaseLink = document.getElementById('lb-case-link') as HTMLAnchorElement | null;
        const prevBtn = document.getElementById('lb-prev');
        const nextBtn = document.getElementById('lb-next');

        const formatTime = (sec: number) => {
          if (!isFinite(sec) || sec < 0) return '00:00';
          const m = Math.floor(sec / 60);
          const s = Math.floor(sec % 60);
          return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
        };

        const renderItem = (item: ClientProject, label: string) => {
          if (elIdx) elIdx.textContent = label;
          if (elCategory) elCategory.textContent = item.categoryLabel;
          if (elTitle) elTitle.textContent = `${item.client}: ${item.title}`;
          if (elSummary) elSummary.textContent = item.summary;
          if (elClient) elClient.textContent = item.client;
          if (elIndustry) elIndustry.textContent = item.industry;
          if (elRole) elRole.textContent = item.role;
          if (elTools) elTools.textContent = item.tools;
          if (elCaseLink) {
            if (item.caseUrl) {
              elCaseLink.href = item.caseUrl;
              elCaseLink.classList.remove('hidden');
            } else {
              elCaseLink.classList.add('hidden');
            }
          }

          if (videoEl) {
            videoEl.pause();
            videoEl.removeAttribute('src');
            videoEl.load();
          }

          if (item.videoUrl && videoEl && controlsEl && placeholderEl) {
            placeholderEl.classList.add('hidden');
            videoEl.classList.remove('hidden');
            controlsEl.classList.remove('hidden');
            controlsEl.classList.add('flex');
            videoEl.poster = item.posterUrl;
            videoEl.src = item.videoUrl;
            videoEl.muted = false;
            if (muteToggle) muteToggle.textContent = 'Sound on';
            if (progressFill) progressFill.style.width = '0%';
            videoEl
              .play()
              .then(() => {
                if (playToggle) playToggle.textContent = 'Pause';
              })
              .catch(() => {
                videoEl.muted = true;
                if (muteToggle) muteToggle.textContent = 'Muted';
                videoEl.play().catch(() => {});
                if (playToggle) playToggle.textContent = 'Pause';
              });
          } else if (videoEl && controlsEl && placeholderEl && posterEl) {
            videoEl.classList.add('hidden');
            controlsEl.classList.add('hidden');
            controlsEl.classList.remove('flex');
            placeholderEl.classList.remove('hidden');
            posterEl.src = item.posterUrl;
            posterEl.alt = `${item.client} ${item.title}`;
          }
        };

        const openIndex = (idx: number) => {
          currentIndex = (idx + projectsData.length) % projectsData.length;
          const item = projectsData[currentIndex];
          renderItem(
            item,
            `Reel ${item.index} / ${String(projectsData.length).padStart(2, '0')} (${item.duration})`
          );
          modal.classList.remove('hidden');
          modal.classList.add('flex');
          modal.setAttribute('aria-hidden', 'false');
          document.body.classList.add('lightbox-open');
          stopScroll();
        };

        const openShowreel = () => {
          renderItem(showreelData, `Showreel 2026 (${showreelData.duration})`);
          modal.classList.remove('hidden');
          modal.classList.add('flex');
          modal.setAttribute('aria-hidden', 'false');
          document.body.classList.add('lightbox-open');
          stopScroll();
        };

        const closeModal = () => {
          videoEl?.pause();
          modal.classList.add('hidden');
          modal.classList.remove('flex');
          modal.setAttribute('aria-hidden', 'true');
          document.body.classList.remove('lightbox-open');
          startScroll();
        };

        document.querySelectorAll<HTMLElement>('[data-open-project]').forEach((el) => {
          const handler = () => {
            const id = el.getAttribute('data-open-project');
            const idx = projectsData.findIndex((p) => p.id === id);
            if (idx !== -1) openIndex(idx);
          };
          el.addEventListener('click', handler);
          cleanups.push(() => el.removeEventListener('click', handler));
        });

        document.querySelectorAll<HTMLElement>('[data-open-showreel]').forEach((el) => {
          el.addEventListener('click', openShowreel);
          cleanups.push(() => el.removeEventListener('click', openShowreel));
        });

        document.querySelectorAll<HTMLElement>('[data-lb-close]').forEach((el) => {
          el.addEventListener('click', closeModal);
          cleanups.push(() => el.removeEventListener('click', closeModal));
        });

        const onBackdrop = (e: MouseEvent) => {
          if (e.target === modal) closeModal();
        };
        modal.addEventListener('click', onBackdrop);
        cleanups.push(() => modal.removeEventListener('click', onBackdrop));

        const onPrev = () => openIndex(currentIndex - 1);
        const onNext = () => openIndex(currentIndex + 1);
        prevBtn?.addEventListener('click', onPrev);
        nextBtn?.addEventListener('click', onNext);
        cleanups.push(() => {
          prevBtn?.removeEventListener('click', onPrev);
          nextBtn?.removeEventListener('click', onNext);
        });

        const togglePlay = () => {
          if (!videoEl || videoEl.classList.contains('hidden')) return;
          if (videoEl.paused) {
            videoEl.play().catch(() => {});
            if (playToggle) playToggle.textContent = 'Pause';
          } else {
            videoEl.pause();
            if (playToggle) playToggle.textContent = 'Play';
          }
        };
        playToggle?.addEventListener('click', togglePlay);
        videoEl?.addEventListener('click', togglePlay);

        const toggleMute = () => {
          if (!videoEl || videoEl.classList.contains('hidden')) return;
          videoEl.muted = !videoEl.muted;
          if (muteToggle) muteToggle.textContent = videoEl.muted ? 'Muted' : 'Sound on';
        };
        muteToggle?.addEventListener('click', toggleMute);

        const onTime = () => {
          if (!videoEl) return;
          const pct = videoEl.duration ? (videoEl.currentTime / videoEl.duration) * 100 : 0;
          if (progressFill) progressFill.style.width = `${pct}%`;
          if (timecodeEl) {
            timecodeEl.textContent = `${formatTime(videoEl.currentTime)} / ${formatTime(videoEl.duration)}`;
          }
        };
        videoEl?.addEventListener('timeupdate', onTime);

        const onScrub = (e: MouseEvent) => {
          if (!videoEl || !videoEl.duration || !progressTrack) return;
          const rect = progressTrack.getBoundingClientRect();
          const ratio = Math.min(Math.max((e.clientX - rect.left) / rect.width, 0), 1);
          videoEl.currentTime = ratio * videoEl.duration;
        };
        progressTrack?.addEventListener('click', onScrub);

        const onKey = (e: KeyboardEvent) => {
          if (modal.classList.contains('hidden')) return;
          if (e.key === 'Escape') closeModal();
          if (e.key === 'ArrowRight') openIndex(currentIndex + 1);
          if (e.key === 'ArrowLeft') openIndex(currentIndex - 1);
          if (e.key === ' ') {
            e.preventDefault();
            togglePlay();
          }
          if (e.key.toLowerCase() === 'm') toggleMute();
        };
        document.addEventListener('keydown', onKey);
        cleanups.push(() => {
          playToggle?.removeEventListener('click', togglePlay);
          videoEl?.removeEventListener('click', togglePlay);
          muteToggle?.removeEventListener('click', toggleMute);
          videoEl?.removeEventListener('timeupdate', onTime);
          progressTrack?.removeEventListener('click', onScrub);
          document.removeEventListener('keydown', onKey);
          document.body.classList.remove('lightbox-open');
        });
      }
    }

    return () => cleanups.forEach((fn) => fn());
  });
}

export function setupMotion() {
  setLoaderFormat((p) => {
    const frames = Math.round((p / 100) * 24);
    return `00:00:${String(frames).padStart(2, '0')}`;
  });

  setTransition({
    leave: (c) =>
      gsap
        .timeline()
        .set(c, { autoAlpha: 1 })
        .fromTo(
          c.querySelector('.curtain__panel'),
          { yPercent: 100 },
          { yPercent: 0, duration: 0.62, ease: ease.inOut }
        ),
    enter: (c) =>
      gsap
        .timeline()
        .to(c.querySelector('.curtain__panel'), {
          yPercent: -100,
          duration: 0.68,
          ease: ease.inOut,
        })
        .set(c, { autoAlpha: 0 }),
  });

  registerButtonFill();
  registerVisitorClock();
  registerConveyorBelt();
  registerAutoplayPreviews();
  registerCaseTimelineDriver();
  registerPortfolioControls();
}

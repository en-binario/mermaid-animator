import type { ReactNode } from 'react';
import Link from '@docusaurus/Link';
import Translate, { translate } from '@docusaurus/Translate';
import useBaseUrl from '@docusaurus/useBaseUrl';
import CodeBlock from '@theme/CodeBlock';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import styles from './index.module.css';

const SAMPLE = `sequenceDiagram
    %% @animator speed=1.25 future=ghosted camera=follow
    %% @chapter "Place order"
    %% @caption "The customer confirms the basket."
    Customer->>+Shop: Confirm order
    %% @pause 1.5s
    Shop-->>-Customer: Confirmed`;

function getFormats() {
  return [
    {
      name: translate({ id: 'home.formats.gif.name', message: 'GIF' }),
      text: translate({
        id: 'home.formats.gif.text',
        message: 'Loops in any chat, issue or slide. Global palette, optional dithering and transparency.',
      }),
    },
    {
      name: translate({ id: 'home.formats.video.name', message: 'WebM / MP4' }),
      text: translate({
        id: 'home.formats.video.text',
        message: 'Video rendered frame-exact in a background worker, with captions burned in.',
      }),
    },
    {
      name: translate({ id: 'home.formats.animatedSvg.name', message: 'Animated SVG' }),
      text: translate({
        id: 'home.formats.animatedSvg.text',
        message: 'Plays as an image in a GitHub README, with a light and dark pair. No scripts.',
      }),
    },
    {
      name: translate({ id: 'home.formats.html.name', message: 'HTML player' }),
      text: translate({
        id: 'home.formats.html.text',
        message: 'One offline file with transport, keyboard control, chapters and step links.',
      }),
    },
    {
      name: translate({ id: 'home.formats.still.name', message: 'SVG / PNG' }),
      text: translate({
        id: 'home.formats.still.text',
        message: 'The current frame, self-contained, at 1×, 2× or 3×, or copied to the clipboard.',
      }),
    },
  ];
}

function Screen({ src, alt, eager = false }: { src: string; alt: string; eager?: boolean }) {
  return (
    <figure className={styles.window}>
      <img
        src={useBaseUrl(`/img/screens/${src}`)}
        alt={alt}
        width={1280}
        height={760}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
      />
    </figure>
  );
}

export default function Home(): ReactNode {
  const formats = getFormats();

  return (
    <Layout
      title={translate({ id: 'home.meta.title', message: 'Animate your Mermaid diagrams in VS Code' })}
      description={translate({
        id: 'home.meta.description',
        message:
          'Mermaid Animator plays the Mermaid diagrams already in your repository as elegant, navigable animations in VS Code, and exports them as GIF, video, animated SVG or an HTML player.',
      })}
    >
      <header className={styles.hero}>
        <div className="container">
          <div className={styles.heroText}>
            <p className={styles.eyebrow}>
              <Translate id="home.hero.eyebrow">VS Code extension · Mermaid 12</Translate>
            </p>
            <Heading as="h1" className={styles.title}>
              <Translate id="home.hero.title">The diagrams already in your repository, animated.</Translate>
            </Heading>
            <p className={styles.lead}>
              <Translate
                id="home.hero.lead"
                values={{ mmd: <code>.mmd</code> }}
              >
                {
                  'Mermaid Animator plays your Mermaid diagrams as elegant, navigable animations, in {mmd} files and in Markdown. Step through a flow, switch to a live service map, narrate it, present it, and export it as a GIF, a video or an animated SVG for your README.'
                }
              </Translate>
            </p>
            <div className={styles.actions}>
              <Link className="button button--primary button--lg" to="/docs/getting-started/">
                <Translate id="home.hero.getStarted">Get started</Translate>
              </Link>
              <Link className="button button--secondary button--lg" href="https://github.com/en-binario/mermaid-animator">
                <Translate id="home.hero.viewOnGitHub">View on GitHub</Translate>
              </Link>
            </div>
          </div>
          <Screen
            src="sequence.png"
            alt={translate({
              id: 'home.hero.screenshotAlt',
              message:
                'The animator panel playing a checkout sequence diagram: step 4 of 11 inside a retry loop, with the inspector, the minimap and the transport',
            })}
            eager
          />
        </div>
      </header>

      <main>
        <section
          className={styles.highlights}
          aria-label={translate({ id: 'home.highlights.ariaLabel', message: 'Highlights' })}
        >
          <div className="container">
            <ul className={styles.highlightList}>
              <li>
                <strong>
                  <Translate id="home.highlights.nothingToChange.title">Nothing to change</Translate>
                </strong>
                <span>
                  <Translate id="home.highlights.nothingToChange.text">
                    Works on the Mermaid you already have, in Markdown and .mmd files.
                  </Translate>
                </span>
              </li>
              <li>
                <strong>
                  <Translate id="home.highlights.liveReload.title">Live while you type</Translate>
                </strong>
                <span>
                  <Translate id="home.highlights.liveReload.text">
                    Edits redraw at once and the panel keeps your step. Errors keep the last good drawing.
                  </Translate>
                </span>
              </li>
              <li>
                <strong>
                  <Translate id="home.highlights.everyType.title">Every diagram type</Translate>
                </strong>
                <span>
                  <Translate id="home.highlights.everyType.text">
                    Sequence diagrams natively; flowcharts and the rest with an ordered reveal.
                  </Translate>
                </span>
              </li>
              <li>
                <strong>
                  <Translate id="home.highlights.private.title">Private</Translate>
                </strong>
                <span>
                  <Translate id="home.highlights.private.text">
                    No network requests. Your diagrams never leave your machine.
                  </Translate>
                </span>
              </li>
            </ul>
          </div>
        </section>

        <section className={styles.feature}>
          <div className={`container ${styles.featureGrid}`}>
            <div className={styles.featureText}>
              <Heading as="h2">
                <Translate id="home.feature.topology.title">The same flow as a live service map</Translate>
              </Heading>
              <p>
                <Translate
                  id="home.feature.topology.text"
                  values={{ keyT: <kbd>T</kbd> }}
                >
                  {
                    'Press {keyT} and participants become nodes, messages merge into weighted edges, and every step sends a pulse along its edge. Switching views morphs one into the other without losing your place.'
                  }
                </Translate>
              </p>
              <Link to="/docs/guide/views/">
                <Translate id="home.feature.topology.link">Sequence, topology, split →</Translate>
              </Link>
            </div>
            <Screen
              src="topology.png"
              alt={translate({
                id: 'home.feature.topology.screenshotAlt',
                message:
                  'The topology view of the checkout flow: Customer, Web App, Payments and Ledger as nodes, with the Ack message pulsing between Ledger and Payments',
              })}
            />
          </div>
        </section>

        <section className={`${styles.feature} ${styles.band}`}>
          <div className={`container ${styles.featureGrid} ${styles.reverse}`}>
            <div className={styles.featureText}>
              <Heading as="h2">
                <Translate id="home.feature.split.title">Both views on one timeline</Translate>
              </Heading>
              <p>
                <Translate
                  id="home.feature.split.text"
                  values={{ keyS: <kbd>S</kbd> }}
                >
                  {
                    'Split view ({keyS}) shows the sequence and the topology side by side, each with its own camera. Hover an element to highlight its counterpart. The inspector tells you where you are: the step, its loop iteration, its chapter and its line in the source.'
                  }
                </Translate>
              </p>
              <Link to="/docs/guide/playback/">
                <Translate id="home.feature.split.link">Playing a diagram →</Translate>
              </Link>
            </div>
            <Screen
              src="split.png"
              alt={translate({
                id: 'home.feature.split.screenshotAlt',
                message:
                  'Split view: the sequence diagram on the left and its topology on the right, both at step 5, with the inspector open',
              })}
            />
          </div>
        </section>

        <section className={styles.feature}>
          <div className={`container ${styles.featureGrid}`}>
            <div className={styles.featureText}>
              <Heading as="h2">
                <Translate id="home.feature.annotations.title">Narrate it with Mermaid comments</Translate>
              </Heading>
              <p>
                <Translate
                  id="home.feature.annotations.text"
                  values={{ commentPrefix: <code>%% @</code>, keyP: <kbd>P</kbd> }}
                >
                  {
                    'Captions, chapters, pauses and per-diagram settings are {commentPrefix} comments, so GitHub and every other renderer ignore them. Prefer a clean source? Keep them in a sidecar file instead. Then press {keyP} to present, with title cards, a clicker and a laser pointer.'
                  }
                </Translate>
              </p>
              <Link to="/docs/authoring/annotations/">
                <Translate id="home.feature.annotations.link">Annotations →</Translate>
              </Link>
            </div>
            <div className={styles.code}>
              <CodeBlock language="text" title="checkout.md">
                {'```mermaid\n' + SAMPLE + '\n```'}
              </CodeBlock>
            </div>
          </div>
        </section>

        <section className={`${styles.feature} ${styles.band}`}>
          <div className="container">
            <Heading as="h2" className={styles.center}>
              <Translate id="home.feature.export.title">Share it anywhere</Translate>
            </Heading>
            <p className={`${styles.center} ${styles.muted}`}>
              <Translate id="home.feature.export.subtitle">
                The export sheet previews the result with its duration and file size before you save.
              </Translate>
            </p>
            <ul className={styles.formats}>
              {formats.map((f) => (
                <li key={f.name}>
                  <strong>{f.name}</strong>
                  <span>{f.text}</span>
                </li>
              ))}
            </ul>
            <p className={styles.center}>
              <Link to="/docs/guide/export/">
                <Translate id="home.feature.export.link">Export and share →</Translate>
              </Link>
            </p>
          </div>
        </section>

        <section className={styles.cta}>
          <div className="container">
            <Heading as="h2">
              <Translate id="home.cta.title">Try it on your diagrams</Translate>
            </Heading>
            <p className={styles.muted}>
              <Translate id="home.cta.subtitle">
                Free and open source under the MIT License. Requires VS Code 1.95 or later.
              </Translate>
            </p>
            <Link className="button button--primary button--lg" to="/docs/getting-started/">
              <Translate id="home.cta.button">Install Mermaid Animator</Translate>
            </Link>
          </div>
        </section>
      </main>
    </Layout>
  );
}

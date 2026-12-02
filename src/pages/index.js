import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import HomepageFeatures from '@site/src/components/HomepageFeatures';
import styles from './index.module.css';

export default function Home() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout title="Documentação" description="Aprenda a usar a Syl para coordenar planejamento, implementação e revisão com Claude Code e Codex.">
      <main>
        <header className={`container ${styles.hero}`}>
          <div className={styles.introduction}>
            <p className={styles.label}>{siteConfig.title} / Documentação em português</p>
            <Heading as="h1">Do ticket<br />à revisão.</Heading>
            <p className={styles.tagline}>{siteConfig.tagline}</p>
            <p className={styles.description}>Coordene Claude Code e Codex em um fluxo com três Roles, Gates do projeto e registros de cada Run.</p>
            <div className={styles.actions}>
              <Link className="button button--primary button--lg" to="/docs/intro">Ler a documentação</Link>
              <Link className={styles.secondary} to="/docs/guia-do-usuario/instalacao">Instalar a Syl</Link>
            </div>
          </div>
          <aside className={styles.example} aria-label="Exemplo de comandos da Syl">
            <p className={styles.exampleTitle}>Um fluxo no terminal</p>
            <pre><code>{'syl init\nsyl plan "Adicionar exportação CSV"\nsyl implement 42 --worktree'}</code></pre>
            <p>O número 42 representa um ticket existente no seu Tracker.</p>
            <div className={styles.harnesses}>Harnesses suportados <strong>Claude Code / Codex</strong></div>
          </aside>
        </header>
        <HomepageFeatures />
        <section className={`container ${styles.paths}`} aria-labelledby="reading-paths">
          <Heading as="h2" id="reading-paths">Encontre seu próximo passo.</Heading>
          <div>
            <Link to="/docs/guia-do-usuario/primeiros-passos">Executar o primeiro fluxo <span aria-hidden="true">→</span></Link>
            <Link to="/docs/guia-do-usuario/configuracao">Configurar Roles e Trackers <span aria-hidden="true">→</span></Link>
            <Link to="/docs/arquitetura/visao-geral">Entender a arquitetura <span aria-hidden="true">→</span></Link>
          </div>
        </section>
      </main>
    </Layout>
  );
}

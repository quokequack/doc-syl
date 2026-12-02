import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import useBaseUrl from '@docusaurus/useBaseUrl';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import HomepageFeatures from '@site/src/components/HomepageFeatures';
import styles from './index.module.css';

export default function Home() {
  const {siteConfig} = useDocusaurusContext();
  const markSrc = useBaseUrl('/img/syl-mark.svg');
  return (
    <Layout title="Documentação" description="Aprenda a usar a Syl para coordenar planejamento, implementação e revisão com Claude Code e Codex.">
      <main>
        <header className={`container ${styles.hero}`}>
          <div className={styles.introduction}>
            <p className={styles.label}>Documentação em português</p>
            <Heading as="h1">Do ticket<br /><span>à revisão.</span></Heading>
            <p className={styles.tagline}>{siteConfig.tagline}</p>
            <p className={styles.description}>Coordene Claude Code e Codex em um fluxo com três Roles, Gates do projeto e registros de cada Run.</p>
            <div className={styles.actions}>
              <Link className="button button--primary button--lg" to="/docs/intro">Ler a documentação</Link>
              <Link className={styles.secondary} to="/docs/guia-do-usuario/instalacao">Instalar a Syl</Link>
            </div>
          </div>
          <div className={styles.visual}>
            <div className={styles.orb} aria-hidden="true">
              <img src={markSrc} alt="" width="240" height="240" />
            </div>
            <aside className={styles.example} aria-label="Exemplo de comandos da Syl">
              <div className={styles.exampleHeader}>
                <span className={styles.windowControls} aria-hidden="true"><i /><i /><i /></span>
                <p>Um fluxo no terminal</p>
              </div>
              <pre><code><span className={styles.command}>syl init</span>{'\n'}<span className={styles.command}>syl plan</span>{' "Adicionar exportação CSV"\n'}<span className={styles.command}>syl implement</span>{' 42 --worktree'}</code></pre>
              <p className={styles.exampleNote}>42 é um exemplo de ticket do seu Tracker.</p>
              <div className={styles.harnesses}><span>Harnesses suportados</span><strong>Claude Code</strong><strong>Codex</strong></div>
            </aside>
          </div>
        </header>
        <HomepageFeatures />
        <section className={`container ${styles.paths}`} aria-labelledby="reading-paths">
          <div className={styles.pathsIntro}>
            <Heading as="h2" id="reading-paths">Seu próximo passo<br />começa aqui.</Heading>
            <p>Da primeira execução aos detalhes da arquitetura, escolha o guia para o que você precisa agora.</p>
          </div>
          <div className={styles.pathLinks}>
            <Link to="/docs/guia-do-usuario/primeiros-passos"><strong>Executar o primeiro fluxo</strong><span>Inicialize o projeto e trabalhe em uma issue.</span></Link>
            <Link to="/docs/guia-do-usuario/configuracao"><strong>Configurar Roles e Trackers</strong><span>Ajuste Harnesses, modelos e limites.</span></Link>
            <Link to="/docs/arquitetura/visao-geral"><strong>Entender a arquitetura</strong><span>Conheça os componentes internos da Syl.</span></Link>
          </div>
        </section>
      </main>
    </Layout>
  );
}

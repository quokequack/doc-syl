import Link from '@docusaurus/Link';
import Translate, {translate} from '@docusaurus/Translate';
import useBaseUrl from '@docusaurus/useBaseUrl';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import HomepageFeatures from '@site/src/components/HomepageFeatures';
import styles from './index.module.css';

export default function Home() {
  const markSrc = useBaseUrl('/img/syl-mark.svg');
  return (
    <Layout
      title={translate({id: 'home.title', message: 'Documentação'})}
      description={translate({
        id: 'home.metaDescription',
        message: 'Aprenda a usar a Syl para coordenar planejamento, implementação e revisão com Claude Code e Codex.',
      })}>
      <main>
        <header className={`container ${styles.hero}`}>
          <div className={styles.introduction}>
            <p className={styles.label}><Translate id="home.label">Documentação em português</Translate></p>
            <Heading as="h1">
              <Translate id="home.heading.start">Do ticket</Translate><br />
              <span><Translate id="home.heading.end">à revisão.</Translate></span>
            </Heading>
            <p className={styles.tagline}><Translate id="home.tagline">Planejamento, implementação e revisão no terminal.</Translate></p>
            <p className={styles.description}><Translate id="home.description">Coordene Claude Code e Codex em um fluxo com três Roles, Gates do projeto e registros de cada Run.</Translate></p>
            <div className={styles.actions}>
              <Link className="button button--primary button--lg" to="/docs/intro">
                <Translate id="home.readDocs">Ler a documentação</Translate>
              </Link>
              <Link className={styles.secondary} to="/docs/guia-do-usuario/instalacao">
                <Translate id="home.install">Instalar a Syl</Translate>
              </Link>
            </div>
          </div>
          <div className={styles.visual}>
            <div className={styles.orb} aria-hidden="true">
              <img src={markSrc} alt="" width="240" height="240" />
            </div>
            <aside className={styles.example} aria-label={translate({id: 'home.example.label', message: 'Exemplo de comandos da Syl'})}>
              <div className={styles.exampleHeader}>
                <span className={styles.windowControls} aria-hidden="true"><i /><i /><i /></span>
                <p><Translate id="home.example.title">Um fluxo no terminal</Translate></p>
              </div>
              <pre><code>
                <span className={styles.command}>syl init</span>{'\n'}
                <span className={styles.command}>syl plan</span>
                {` "${translate({id: 'home.example.prompt', message: 'Adicionar exportação CSV'})}"\n`}
                <span className={styles.command}>syl implement</span>{' 42 --worktree'}
              </code></pre>
              <p className={styles.exampleNote}><Translate id="home.example.note">42 é um exemplo de ticket do seu Tracker.</Translate></p>
              <div className={styles.harnesses}><span><Translate id="home.example.harnesses">Harnesses suportados</Translate></span><strong>Claude Code</strong><strong>Codex</strong></div>
            </aside>
          </div>
        </header>
        <HomepageFeatures />
        <section className={`container ${styles.paths}`} aria-labelledby="reading-paths">
          <div className={styles.pathsIntro}>
            <Heading as="h2" id="reading-paths">
              <Translate id="home.paths.heading.start">Seu próximo passo</Translate><br />
              <Translate id="home.paths.heading.end">começa aqui.</Translate>
            </Heading>
            <p><Translate id="home.paths.description">Da primeira execução aos detalhes da arquitetura, escolha o guia para o que você precisa agora.</Translate></p>
          </div>
          <div className={styles.pathLinks}>
            <Link to="/docs/guia-do-usuario/primeiros-passos">
              <strong><Translate id="home.paths.firstRun.title">Executar o primeiro fluxo</Translate></strong>
              <span><Translate id="home.paths.firstRun.description">Inicialize o projeto e trabalhe em uma issue.</Translate></span>
            </Link>
            <Link to="/docs/guia-do-usuario/configuracao">
              <strong><Translate id="home.paths.config.title">Configurar Roles e Trackers</Translate></strong>
              <span><Translate id="home.paths.config.description">Ajuste Harnesses, modelos e limites.</Translate></span>
            </Link>
            <Link to="/docs/arquitetura/visao-geral">
              <strong><Translate id="home.paths.architecture.title">Entender a arquitetura</Translate></strong>
              <span><Translate id="home.paths.architecture.description">Conheça os componentes internos da Syl.</Translate></span>
            </Link>
          </div>
        </section>
      </main>
    </Layout>
  );
}

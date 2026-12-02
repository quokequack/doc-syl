import Link from '@docusaurus/Link';
import Heading from '@theme/Heading';
import styles from './styles.module.css';

const features = [
  {
    icon: 'M8 6h12M8 12h12M8 18h8M3 6h.01M3 12h.01M3 18h.01',
    role: 'plan',
    title: 'Planeje com contexto.',
    description: 'Defina o escopo em uma sessão interativa e produza tickets no Tracker escolhido para o projeto.',
    to: '/docs/guia-do-usuario/comandos#planejar',
  },
  {
    icon: 'm8 7-5 5 5 5m8-10 5 5-5 5m-3-13-2 20',
    role: 'implement',
    title: 'Implemente por issue.',
    description: 'Acione o Harness configurado e execute os Gates do projeto antes de enviar as mudanças à revisão.',
    to: '/docs/guia-do-usuario/comandos#implementar',
  },
  {
    icon: 'm8 12 3 3 5-6M12 3l8 3v6c0 5-8 9-8 9s-8-4-8-9V6l8-3Z',
    role: 'review',
    title: 'Revise e acompanhe.',
    description: 'Use o Verdict e os findings para orientar correções. Consulte os registros de cada Run e o consumo de tokens.',
    to: '/docs/arquitetura/fluxo-de-execucao',
  },
];

export default function HomepageFeatures() {
  return (
    <section className={`container ${styles.features}`} aria-labelledby="roles-title">
      <div className={styles.intro}>
        <Heading as="h2" id="roles-title">Três Roles. Um fluxo conectado.</Heading>
        <p>Contexto para planejar, Gates para implementar e feedback para evoluir.</p>
      </div>
      <div className={styles.grid}>
        {features.map(({icon, role, title, description, to}) => (
          <article key={role} className={styles.feature}>
            <div className={styles.role}><span className={styles.icon}><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={icon} /></svg></span><code>{role}</code></div>
            <Heading as="h3">{title}</Heading>
            <p>{description}</p>
            <Link to={to}>Explorar {role}</Link>
          </article>
        ))}
      </div>
    </section>
  );
}

import Link from '@docusaurus/Link';
import Heading from '@theme/Heading';
import styles from './styles.module.css';

const features = [
  {
    number: '01',
    role: 'plan',
    title: 'Planeje com contexto.',
    description: 'Defina o escopo em uma sessão interativa e produza tickets no Tracker escolhido para o projeto.',
    to: '/docs/guia-do-usuario/comandos#planejar',
  },
  {
    number: '02',
    role: 'implement',
    title: 'Implemente por issue.',
    description: 'Acione o Harness configurado e execute os Gates do projeto antes de enviar as mudanças à revisão.',
    to: '/docs/guia-do-usuario/comandos#implementar',
  },
  {
    number: '03',
    role: 'review',
    title: 'Revise e acompanhe.',
    description: 'Use o Verdict e os findings para orientar correções. Consulte os registros de cada Run e o consumo de tokens.',
    to: '/docs/arquitetura/fluxo-de-execucao',
  },
];

export default function HomepageFeatures() {
  return (
    <section className={styles.features} aria-label="Os três Roles da Syl">
      <div className={`container ${styles.grid}`}>
        {features.map(({number, role, title, description, to}) => (
          <article key={role} className={styles.feature}>
            <div className={styles.role}><span className={styles.number} aria-hidden="true">{number}</span><code>{role}</code></div>
            <Heading as="h2">{title}</Heading>
            <p>{description}</p>
            <Link to={to}>Explorar {role} <span aria-hidden="true">→</span></Link>
          </article>
        ))}
      </div>
    </section>
  );
}

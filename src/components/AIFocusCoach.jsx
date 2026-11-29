import { useState } from 'react';

export default function AIFocusCoach({ applications, onTogglePriority }) {
  const [recommendations, setRecommendations] = useState(null);
  const [errorMessage, setErrorMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  async function getRecommendations() {
    setIsLoading(true);
    setErrorMessage('');
    setRecommendations(null);
    try {
      const response = await fetch('/api/ai/focus', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          applications: applications.map(({ id, company, jobTitle, status, dateApplied }) => ({
            id, company, jobTitle, status, dateApplied,
          })),
        }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'The focus coach could not make a recommendation.');
      setRecommendations(data);
    } catch (error) {
      setErrorMessage(error.message || 'Could not contact the AI focus coach.');
    } finally {
      setIsLoading(false);
    }
  }

  const applicationById = new Map(applications.map((application) => [application.id, application]));

  return (
    <section className="side-panel ai-coach card border-0 p-3 p-md-4" aria-label="AI focus coach">
      <p className="eyebrow mb-1">AI FOCUS COACH</p>
      <h2 className="h5 mb-2">What should I focus on?</h2>
      <p className="small text-secondary mb-3">
        Ask for a suggested next step. Only the application ID, company, role, status, and applied date are sent when you request advice.
      </p>
      <button className="btn btn-primary w-100" type="button" onClick={getRecommendations} disabled={isLoading || applications.length === 0}>
        {isLoading ? 'Thinking…' : 'Get AI recommendations'}
      </button>
      {errorMessage && <p className="alert alert-warning small mt-3 mb-0" role="alert">{errorMessage}</p>}
      {recommendations && (
        <div className="mt-3" aria-live="polite">
          <p className="small text-secondary">{recommendations.summary}</p>
          {recommendations.recommendations.map((item) => {
            const application = applicationById.get(item.applicationId);
            if (!application) return null;
            return (
              <article className="coach-recommendation" key={item.applicationId}>
                <h3 className="h6 mb-1">{application.company} · {application.jobTitle}</h3>
                <p className="small mb-1">{item.reason}</p>
                <p className="small text-secondary mb-2"><strong>Next step:</strong> {item.nextStep}</p>
                {!application.isPriority ? (
                  <button className="btn btn-outline-primary btn-sm" type="button" onClick={() => onTogglePriority(application.id)}>
                    ☆ Star this application
                  </button>
                ) : (
                  <span className="priority-confirmation">★ Starred for focus</span>
                )}
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}

function SuccessStep({ appId, referenceId }) {
  return (
    <section className="success-state">
      <div className="success-mark">✓</div>
      <h2>EcoCash Application Submitted!</h2>
      <p>
        Reference ID: <span>{referenceId}</span>
      </p>
      <p>Your EcoCash loan request has been submitted successfully.</p>
      <small>Session {appId || 'connected'}</small>
    </section>
  )
}

export default SuccessStep
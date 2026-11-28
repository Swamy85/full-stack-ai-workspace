function ErrorMessage({ message, onRetry }) {
  return (
    <div className="state-container error-state">

      <h3>Something went wrong</h3>

      <p>{message}</p>

      {onRetry && (
        <button
          className="primary-btn"
          onClick={onRetry}
        >
          Try Again
        </button>
      )}

    </div>
  );
}

export default ErrorMessage;
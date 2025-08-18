import { useNavigate } from 'react-router-dom';
import { RoutePaths } from '../Routing/RoutePaths';

export const ErrorFallback = ({ error, resetErrorBoundary }) => {
  const navigate = useNavigate();

  return (
    <div
      role="alert"
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        width: '100%',
        minHeight: '50vh',
        padding: '2rem',
        textAlign: 'center',
      }}
    >
      <div style={{ marginBottom: '2rem' }}>
        <h2
          style={{
            fontSize: '1.5rem',
            fontWeight: 'bold',
            marginBottom: '1rem',
            color: '#dc3545',
          }}
        >
          Oops! Something went wrong
        </h2>

        <p
          style={{
            color: '#666',
            marginBottom: '2rem',
            fontSize: '1rem',
          }}
        >
          We encountered an unexpected error. Please try again or contact
          support if the problem persists.
        </p>

        <div
          style={{
            display: 'flex',
            gap: '1rem',
            justifyContent: 'center',
            flexWrap: 'wrap',
          }}
        >
          <button
            onClick={resetErrorBoundary}
            style={{
              padding: '0.75rem 1.5rem',
              backgroundColor: '#007bff',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              fontSize: '1rem',
              fontWeight: '500',
            }}
            onMouseOver={(e) => (e.target.style.backgroundColor = '#0056b3')}
            onMouseOut={(e) => (e.target.style.backgroundColor = '#007bff')}
          >
            Try Again
          </button>

          <button
            onClick={() => {
              resetErrorBoundary();
              navigate(RoutePaths.Flights);
            }}
            style={{
              padding: '0.75rem 1.5rem',
              backgroundColor: 'transparent',
              color: '#007bff',
              border: '1px solid #007bff',
              borderRadius: '4px',
              cursor: 'pointer',
              fontSize: '1rem',
              fontWeight: '500',
            }}
            onMouseOver={(e) => {
              e.target.style.backgroundColor = '#007bff';
              e.target.style.color = 'white';
            }}
            onMouseOut={(e) => {
              e.target.style.backgroundColor = 'transparent';
              e.target.style.color = '#007bff';
            }}
          >
            Go to Flights
          </button>
        </div>
      </div>

      <div
        style={{
          marginTop: '2rem',
          fontSize: '0.875rem',
          color: '#999',
        }}
      >
        Error details: {error.message}
      </div>
    </div>
  );
};

import { Route, Routes } from 'react-router-dom';
import { RoutePaths } from './RoutePaths';
import Flights from '../Pages/Flights';
import { ErrorLayout } from '../Components/ErrorLayout';
export const Router = () => (
  <Routes>
    <Route
      path={RoutePaths.Flights}
      element={
        <ErrorLayout>
          <Flights />
        </ErrorLayout>
      }
    />
  </Routes>
);

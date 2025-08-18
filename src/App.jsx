import { useState } from 'react';
import NavBar from './Components/NavBar';
import SideBar from './Components/Sidebar';
import { BrowserRouter } from 'react-router-dom';
import { Router } from './Routing/Router';

function App() {
  const [isDrawerOpen, setDrawerOpen] = useState(false);
  const toggleDrawer = () => {
    setDrawerOpen(!isDrawerOpen);
  };
  return (
    <BrowserRouter>
      <div
        style={{ display: 'flex', flexDirection: 'column', height: '100vh' }}
      >
        <div style={{ flexShrink: 0, zIndex: 1201 }}>
          <NavBar toggleDrawer={toggleDrawer} />
        </div>
        <div style={{ display: 'flex', flex: 1 }}>
          <SideBar
            isDrawerOpen={isDrawerOpen}
            onClose={() => setDrawerOpen(false)}
          />

          <main
            style={{
              paddingLeft: '12px',
              overflow: 'auto',
              flexGrow: 1,
              marginTop: 1,
            }}
          >
            <Router />
          </main>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;

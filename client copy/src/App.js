import './App.css';
import {BrowserRouter as Router , Routes , Route} from 'react-router-dom'
import { AuthProvider } from './context/AuthContext.jsx';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx'
import { ROUTES } from './utils/constants.js';
import Auth from './pages/Auth.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import Dashboard from './pages/Dashboard.jsx';
import HostSession from './pages/HostSesssion.jsx';
import JoinSession from './pages/JoinSession.jsx';




    function Layout({children , showHeader=true , showFooter=true}){
        return (
          <>
               { showHeader && <Header/> }
               <main className={showHeader ? 'pt-16' :''}>
                   {children}
               </main>
               { showFooter && <Footer/> }
          </>
        )
    }



function App() {
  return (
    <AuthProvider>
        <Router>
           <div className=' min-h-screen flex flex-col bg-gray-50 '>
               <Routes>
                   <Route
                        path='/'
                        element={
                          <Layout>
                              <Home/> 
                          </Layout>
                        }
                   />


                   <Route
                        path={ROUTES.LOGIN}
                        element={
                          <Layout showHeader={false} showFooter={false}>
                              <Auth/> 
                          </Layout>
                        }
                   />


                        <Route
                                path={ROUTES.REGISTER}
                                element={
                                <Layout showHeader={false} showFooter={false}>
                                    <Auth/> 
                                </Layout>
                                }
                        />

                   {/* //ProtectedRoute */}
                        <Route
                            path={ROUTES.DASHBOARD}
                            element={
                                <ProtectedRoute> 
                                    <Layout>
                                        <Dashboard/> 
                                    </Layout>
                                </ProtectedRoute>
                            }
                        />

                        <Route
                            path={ROUTES.HOST}
                            element={
                            <Layout>
                                <HostSession/> 
                            </Layout>
                        }
                        />

                        <Route
                            path={ROUTES.JOIN}
                            element={
                            <Layout >
                                <JoinSession/> 
                            </Layout>
                        }
                       />
{/* j */}

                        <Route
                            path='*'
                            element={
                            <Layout showFooter={false} showHeader={false} >
                                           <div class="relative flex min-h-screen  flex-col  items-center justify-center overflow-hidden bg-slate-950 px-6 py-24 text-center text-slate-100 antialiased sm:py-32 lg:px-8">
                                               <div aria-hidden="true" class="pointer-events-none absolute -top-24 left-1/2 -z-10 -translate-x-1/2 transform-gpu blur-3xl">
                                                <div class="aspect-[1155/678] w-[60rem] bg-gradient-to-tr from-indigo-600 to-purple-500 opacity-20"></div>
                                            </div>

                                            <div class="max-w-xl">
                                                
                                                <p class="inline-flex items-center rounded-full bg-indigo-500/10 px-3.5 py-1 text-sm font-semibold text-indigo-400 ring-1 ring-inset ring-indigo-500/20">
                                                Error 404
                                                </p>

                                                <h1 class="mt-6 text-4xl font-bold tracking-tight text-white sm:text-6xl">
                                                Page not found
                                                </h1>

                                               
                                                <p class="mt-6 text-base leading-7 text-slate-400 sm:text-lg">
                                                Sorry, we couldn’t find the page you’re looking for. It might have been moved, deleted, or the URL may be misspelled.
                                                </p>

                                                <div class="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
                                                <a
                                                    href="/"
                                                    class="w-full rounded-lg bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 sm:w-auto"
                                                >
                                                    Go back home
                                                </a>
                                                <button
                                                    type="button"
                                                    onclick="history.back()"
                                                    class="w-full rounded-lg bg-slate-800/80 px-5 py-3 text-sm font-semibold text-slate-200 ring-1 ring-inset ring-slate-700 transition-all duration-200 hover:bg-slate-800 hover:text-white sm:w-auto"
                                                >
                                                    &larr; Previous page
                                                </button>
                                                </div>
                                            </div>
                                            </div>

                            </Layout>
                        }
                       />



               </Routes>
           </div>
        </Router>
    </AuthProvider>
  );
}

export default App;

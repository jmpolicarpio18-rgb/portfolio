import ErrorBoundary from './components/ErrorBoundary'
import Footer from './components/Footer'
import FloatingContactModal from './components/FloatingContactModal'
import Header from './components/Header'
import InteractiveBackdrop from './components/InteractiveBackdrop'
import PageSeo from './components/PageSeo'
import ScrollManager from './components/ScrollManager'
import Home from './pages/Home'

export default function App() {
  return (
    <div className="relative isolate min-h-screen bg-transparent text-[color:var(--color-text)]">
      <InteractiveBackdrop />
      <PageSeo />
      <div className="relative z-10">
        <Header />
        <ScrollManager />
        <ErrorBoundary>
          <main>
            <Home />
          </main>
        </ErrorBoundary>
        <FloatingContactModal />
        <Footer />
      </div>
    </div>
  )
}

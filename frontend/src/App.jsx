import AuthProvider from './features/auth/AuthContext'
import { SongContextProvider } from './features/home/song.context'
import AppRoutes from './routes/AppRoutes'

const App = () => {
  return (
    <>
      <AuthProvider>
        <SongContextProvider>

        <AppRoutes />

        </SongContextProvider>
      </AuthProvider>
    </>
  )
}

export default App
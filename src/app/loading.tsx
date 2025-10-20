import Spinner from '../components/Spinner';


export default function loading() {
  return (
    <div className="w-341.5 h-192 bg-[url('/main-bg.jpg')] flex items-center justify-center " >
        <Spinner size="80" />
    </div>
  )
}

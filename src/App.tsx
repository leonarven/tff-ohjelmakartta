import './styles/App.css'

import festivalDataJSON from './festivalData.json'

const festivalData: FestivalData = new FestivalData( festivalDataJSON );

import { BrowserRouter } from 'react-router-dom'
import { TagProvider } from './context/TagContext'
import ScheduleView from './ScheduleView'
import { FestivalData } from './FestivalData'

(window as any).festivalData = festivalData;

function App() {
  return (
    <BrowserRouter>
      <TagProvider>
        <ScheduleView festivalData={festivalData} />
      </TagProvider>
    </BrowserRouter>
  )
}

export default App

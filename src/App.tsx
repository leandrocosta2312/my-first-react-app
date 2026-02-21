import './App.css'
import Family from './components/basic/Family'
import FamilyMember from './components/basic/FamilyMember'
import RandomNumber from './components/RandomNumber'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import FirstComponent from './components/basic/FirstComponent'

function App() {

  return (
    <div className="dark min-h-screen bg-background text-foreground app flex min-h-svh flex-col items-center justify-center gap-6 p-4 md:p-8">
      <h1 className="scroll-m-20 text-center text-4xl font-extrabold tracking-tight text-balance">Fundamentos React</h1>
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle>#3 Family component</CardTitle>
          <CardDescription>
            Example of a family component that uses React.Children and React.cloneElement to pass props to its children.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Family lastName="Smith">
            <FamilyMember name="John" />
            <FamilyMember name="Jane" />
            <FamilyMember name="Jack" />
          </Family>
        </CardContent>
      </Card>


      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle>#2 Random number</CardTitle>
          <CardDescription>
            Example of a random number generator component.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <RandomNumber min={1} max={100} />
        </CardContent>
      </Card>

      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle>#1 First Component</CardTitle>
          <CardDescription>
            Example of a first component.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <FirstComponent />
        </CardContent>
      </Card>
    </div>
  )
}

export default App

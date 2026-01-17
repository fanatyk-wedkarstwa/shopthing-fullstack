import CreateForm from './Components/CreateForm';

function CreatePage() {

  return (
    <div className='text-white mx-[4%] m-2 flex flex-col gap-8 h-full items-center'>
      <h1 className='dark:text-white text-black text-4xl'>Create New Product</h1>
      <div className='w-1/2'>
        <CreateForm/>
      </div> 
    </div>  
  )
}

export default CreatePage

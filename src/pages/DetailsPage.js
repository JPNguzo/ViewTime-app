import React from 'react'
import { useParams } from 'react-router-dom'
import useFetchDetails from '../hooks/useFetchDetails'
import { useSelector } from 'react-redux'
import moment from 'moment'
import Divider from '../components/Divider'
import useFetch from '../hooks/useFetch'
import HorizontalScollCard from '../components/HorizontalScollCard'


const DetailsPage = () => {
  const params = useParams()
  const imageURL = useSelector(state => state.viewtimeData.imageURL)

  
  const { data } = useFetchDetails(`/${params?.explore}/${params?.id}`)
  const { data :castData} = useFetchDetails(`${params?.explore}/${params?.id}/credits`)

  const{ data : similarData } = useFetch(`/${params?.explore}/${params?.id}/similar`)
  const{ data : recommendationsData } = useFetch(`/${params?.explore}/${params?.id}/recommendations`)
 
  console.log("data", data)
  console.log("star cast", castData)

  const duration = (Number(data.runtime)/60).toFixed(1).split(".")
  const writers = castData?.crew
  ?.filter(member => 
    ["writer", "screenplay", "screen story"].some(role => 
      member?.job?.toLowerCase().includes(role)
    )
  )
  ?.map(member => member?.name)
  ?.join(", ") || "Not available" 

  console.log("Filtered writers:", writers)

  
  return (
    <div>
        
        <div className='w-full h-[280px] relative hidden lg:block'>
          <div className='w-full h-full'>
             <img
             src= {imageURL+data?.backdrop_path}
             className='w-full h-full object-cover'

          />
          </div>
          <div className='absolute w-full h-full top-0 bg-gradient-to-t from-neutral-900/90 to-transparent'></div>

        </div>
        <div className='container mx-auto px-3 py-16 lg:py-0 flex flex-col lg:flex-row gap-5 lg:gap-10'>
          <div className=' relative mx-auto lg: -mt-28 lg:ml-0 mx-0 w-fit min-w-60'>
            <img
             src= {imageURL+data?.poster_path}
             className='h-80 w-60 object-cover rounded'

            />
          </div>

          <div>

            <h2 className='text-2xl lg:text-4xl font-bold text-white'>{data.title || data.name }</h2>
            <p className='text-neutral-400'>{data.tagline}</p>


            <Divider/>
            
            <div className='flex items-center gap-3'>
              <p>
                Rating : {Number(data.vote_average).toFixed(1)}+
              </p>

              <span></span>

              <p>
                View : {Number(data.vote_count)}
              </p>

              <span></span>

              <p>Duration : {duration[0]}h {duration[1]}m </p>
            </div>

            <Divider/>

            <div>
              <h3 className='text-xl font-bold text-white '>Overview</h3>
              <p>{data.overview}</p>

            <Divider/>

              <div className='flex item-center gap-3 my-3 text-center'>
                 <p>
                  Status : {data.release}
                 </p>
                 <span></span>

                 <p>
                   Release Date : {moment(data.release_date).format("MMMM DD YYYY")}
                 </p>
                 <span></span>

                 <p>
                  Revenue : { Number(data.revenue)}
                 </p>
              </div>

              <Divider/>
            </div>

            <div>
              <p> <span className ='text-white'> Director</span> : {castData?.crew?.find(person => person.job === "Director")?.name || "unknown" }</p> 

              <Divider/>

              <p>
                <span className="text-white ">Writers</span>: {writers}
              </p>
            </div>

            <Divider/> 

            <h2 className='font-bold text-lg'>Cast</h2>      

            <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4'>
              {castData?.cast?.filter(el => el.profile_path).map((starCast, index) => (
                <div key={index} className='text-center flex flex-col items-center gap-2'>
                  <div>
                    <img
                      src={imageURL + starCast?.profile_path}
                      className='w-24 h-24 object-cover rounded-full'
                    />
                  </div>
                  <p className='font-bold text-sm text-neutral-400 text-center'>{starCast?.name}</p>
                </div>
              ))
              }
            </div> 

          </div>
        </div>

        <div>

          <HorizontalScollCard data={similarData} heading={"Similar "+ params?.explore} media_type={params?.explore}/> 
          <HorizontalScollCard data={recommendationsData} heading={"Recommendations "+ params?.explore} media_type={params?.explore}/>

        </div>

    </div>
  )
}

export default DetailsPage


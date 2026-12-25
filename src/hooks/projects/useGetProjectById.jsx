import { getAllProjectByIdFn } from '@/services/projects/services'
import { useQuery } from '@tanstack/react-query'


const useGetProjectById = (data) => {

    const {data : project, isLoading, isError, error} = useQuery({
            queryKey: ['projectById',data.id],
            queryFn: ()=> getAllProjectByIdFn(data.id),
        })
    
        return {project, isLoading, isError, error}
}

export default useGetProjectById
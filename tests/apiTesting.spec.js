import {test,expect} from '@playwright/test'
import testData from './../data/apiTesting.json'


test('API Testing GET Request',async({request})=>{

     const headers= {
                'x-api-key': 'pro_fd12737c3cdb35e7ca3ed124bd35fa8fd66ec1900bd854754bfeaedfd0342be2',

                'X-Reqres-Env': 'prod'
            }

  const postResponse = await request.post("https://reqres.in/api/users",{
    headers,
    data :{
      name: testData.data[0].name,
      job: testData.data[0].job
    }
  })
  await expect(postResponse.status()).toBe(201)
  const user = await postResponse.json()
  console.log(user)
  const userID = user.id

  await expect(user).toMatchObject({
      name: 'Seru',
      job: 'Test Engineer'
  })



  const putResponse = await request.put(`https://reqres.in/api/users/${userID}`,{
    headers,
    data: {
      name: testData.data[1].name,
      job: testData.data[1].job, 
    }
  })

  await expect(putResponse.status()).toBe(200)
  const body = await putResponse.json()

  await expect(body.name).toBe(testData.data[1].name);
  await expect(body.job).toBe('Automation Test Engineer')
  await expect(body).toMatchObject({
      name: testData.data[1].name,
      job: testData.data[1].job
  })
 
  const id = body.id

  const getRes = await request.patch(`https://reqres.in/api/users/${userID}`,
    {
      headers,
      data: {
        "job" : "Senior Engineer"
      }
    }
  )

  await expect(getRes.status()).toBe(200)

  const data = await getRes.json()
  
  await expect(data).toMatchObject({
    job: 'Senior Engineer'
  })
  

  const deleteRequest = await request.delete(`https://reqres.in/api/users/${userID}`,
    {headers}
  )

  await expect(deleteRequest.status()).toBe(204)

})
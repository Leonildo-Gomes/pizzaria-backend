import { v2 as cloudinary, UploadApiResponse } from 'cloudinary';
import { Request, Response } from "express";
import { UploadedFile } from 'express-fileupload';
import { CreateProductService } from "../../services/product/CreateProductService";

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_NAME,
    api_key: process.env.CLOUDINARY_KEY,
    api_secret: process.env.CLOUDINARY_SECRET
})
class CreateProductController {
    async handle(request: Request, response: Response) {
        const { name, description, price, category_id } = request.body;
        const createProductService = new CreateProductService();
       
        if(!name || !description || !price || !category_id){
            throw new Error("Preencha todos os campos");
        }
        
        if(!request.files || Object.keys(request.files).length === 0) {
            throw new Error("Error upload file");
        }  else {
            const file: UploadedFile = request.files['file'] as UploadedFile;
            //let banner= request.file.filename;
            const resultFile:UploadApiResponse = await  new Promise ((resolve, reject) =>{
                cloudinary.uploader.upload_stream({}, (error, result) => {
                    if(error){
                        reject(error);
                    }
                    resolve(result);
                }).end(file.data);
            });
        
            
            const product = await createProductService.execute({
                name,
                description,
                price,
                banner: resultFile.secure_url,
                category_id
            });
            return response.json(product);
        }
    }
    

}

export { CreateProductController };

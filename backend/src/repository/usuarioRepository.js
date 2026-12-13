import { ConflictError } from '../error/AppError.js'
import { UniqueConstraintError } from 'sequelize'

export class UsuarioRepository {
    constructor(model) {
        this.model = model
    }

    
    async criar(dados) {
        try {
            return await this.model.create(dados);
        } catch (error) {
            if(error instanceof UniqueConstraintError) {
                throw new ConflictError('Usuario')
            } else {
                throw error
            }
        }
    }

    async buscarPorId(id) {
        return await this.model.findByPk(id);
    }

    async buscarPorEmail(email) {
        return this.model.findOne({
            where: {email}
        });
    }

}
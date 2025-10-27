import { UserLocalRepositoryImp} from "../../../data/repositories/UserLocalRepository";
import {ResponseApiDelivery} from "../../../data/sources/remote/models/ResponseApiDelivery";

const { remove } = new UserLocalRepositoryImp();

export const RemoveUserLocalUseCase = async () => {
    return await remove();
}
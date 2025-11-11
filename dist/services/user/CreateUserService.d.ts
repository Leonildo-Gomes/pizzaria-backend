export interface UserRequest {
    name: string;
    email: string;
    password: string;
}
declare class CreateUserService {
    execute({ name, email, password }: UserRequest): Promise<{
        user: {
            name: string;
            id: string;
            email: string;
        };
    }>;
}
export { CreateUserService };
//# sourceMappingURL=CreateUserService.d.ts.map
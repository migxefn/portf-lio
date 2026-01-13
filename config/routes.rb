Rails.application.routes.draw do
   root "pages#home"

  get "/sobre", to: "pages#about"
  get "/projetos", to: "pages#projects"
  get "/contato", to: "pages#contact"
end

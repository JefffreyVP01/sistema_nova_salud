class BaseRepository {
  GetAll() {
    throw new Error("GetAll() must be implemented");
  }

  GetById(id) {
    throw new Error("GetById() must be implemented");
  }

  Create(data) {
    throw new Error("Create() must be implemented");
  }

  Update(id, data) {
    throw new Error("Update() must be implemented");
  }

  Delete(id) {
    throw new Error("Delete() must be implemented");
  }
}

module.exports = BaseRepository;
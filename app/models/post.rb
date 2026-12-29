class Post < ApplicationRecord
  validates :title, :description, :upvotes, :downvotes, presence: true
end
